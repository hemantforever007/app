from fastapi import FastAPI, APIRouter, HTTPException
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection - with error handling for production
mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017')
db_name = os.environ.get('DB_NAME', 'test_database')
mongodb_required = os.environ.get('MONGODB_REQUIRED', 'false').lower() == 'true'

# Initialize MongoDB client
client = None
db = None

try:
    # Parse MongoDB URL to add necessary parameters for Atlas compatibility
    if 'mongodb+srv://' in mongo_url or 'mongodb.net' in mongo_url:
        # Atlas connection - add retry writes and auth mechanism
        if '?' not in mongo_url:
            mongo_url += '?retryWrites=true&w=majority'
        client = AsyncIOMotorClient(
            mongo_url,
            serverSelectionTimeoutMS=10000,
            connectTimeoutMS=10000,
            socketTimeoutMS=10000
        )
    else:
        # Local MongoDB connection
        client = AsyncIOMotorClient(
            mongo_url,
            serverSelectionTimeoutMS=5000,
            connectTimeoutMS=5000,
            socketTimeoutMS=5000
        )
    
    db = client[db_name]
    logging.info(f"MongoDB client initialized for database: {db_name}")
except Exception as e:
    error_msg = f"MongoDB initialization error: {e}"
    if mongodb_required:
        logging.error(error_msg)
        raise
    else:
        logging.warning(f"{error_msg} - Continuing without MongoDB (not required)")
        client = None
        db = None

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World", "status": "ok"}

@api_router.get("/health")
async def health_check():
    """Health check endpoint for Kubernetes"""
    health_status = {
        "status": "healthy",
        "database": "connected" if db is not None else "unavailable"
    }
    
    # Try to ping MongoDB if available
    if db is not None:
        try:
            await client.admin.command('ping')
            health_status["database"] = "connected"
        except Exception as e:
            logging.warning(f"MongoDB health check failed: {e}")
            health_status["database"] = "unavailable"
    
    return health_status

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    if db is None:
        raise HTTPException(status_code=503, detail="Database not available")
    
    try:
        status_dict = input.model_dump()
        status_obj = StatusCheck(**status_dict)
        
        # Convert to dict and serialize datetime to ISO string for MongoDB
        doc = status_obj.model_dump()
        doc['timestamp'] = doc['timestamp'].isoformat()
        
        _ = await db.status_checks.insert_one(doc)
        return status_obj
    except Exception as e:
        logging.error(f"Error creating status check: {e}")
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    if db is None:
        raise HTTPException(status_code=503, detail="Database not available")
    
    try:
        # Exclude MongoDB's _id field from the query results
        status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
        
        # Convert ISO string timestamps back to datetime objects
        for check in status_checks:
            if isinstance(check['timestamp'], str):
                check['timestamp'] = datetime.fromisoformat(check['timestamp'])
        
        return status_checks
    except Exception as e:
        logging.error(f"Error fetching status checks: {e}")
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    if client:
        client.close()
        logging.info("MongoDB client closed")