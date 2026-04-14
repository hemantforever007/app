# Deployment Configuration Notes

## MongoDB Configuration for Production

This portfolio application is designed to work **with or without MongoDB**.

### Current Setup:
- **Frontend**: Uses mock data from `/app/frontend/src/data/mock.js` 
- **Backend**: Provides optional status check endpoints at `/api/status`
- **MongoDB**: Only used for `/api/status` endpoints (not required for main functionality)

### Environment Variables:

#### Backend (.env)
```
MONGO_URL=<your-atlas-connection-string>
DB_NAME=portfolio_db
CORS_ORIGINS=*
MONGODB_REQUIRED=false
```

#### For MongoDB Atlas Connection:
The MONGO_URL should follow this format:
```
mongodb+srv://<username>:<password>@<cluster-url>/<database>?retryWrites=true&w=majority
```

### Deployment Notes:

1. **MongoDB Migration Error**: 
   - The error `Authentication failed` during MongoDB migration is due to localhost MONGO_URL
   - In production, replace with actual Atlas connection string
   - Set `MONGODB_REQUIRED=false` if MongoDB is not critical for your portfolio

2. **Application Behavior**:
   - If MongoDB is unavailable, the app continues to run
   - `/api/` returns `{"message": "Hello World", "status": "ok"}`
   - `/api/health` returns database status
   - `/api/status` endpoints return 503 if database unavailable

3. **No Migrations Required**:
   - This app has no database migrations
   - The `/migrations` directory exists but is empty
   - Portfolio data is static (mock data in frontend)

### Fixing Deployment Error:

**Option 1: Provide Valid MongoDB Atlas URL**
- Update MONGO_URL in backend/.env with actual Atlas connection string
- Ensure Atlas cluster allows connections from Emergent IPs

**Option 2: Make MongoDB Optional (Current Approach)**
- Set `MONGODB_REQUIRED=false`
- Application runs without MongoDB
- Status endpoints return appropriate errors

**Option 3: Remove MongoDB Dependency**
- Remove `/api/status` endpoints if not needed
- Remove MongoDB from requirements.txt
- Simplify backend to just serve health checks

### Recommended for Portfolio Site:
Since this is a portfolio/resume website with static content (mock data), **Option 2** is recommended:
- Keep MongoDB optional
- Focus on frontend functionality
- Backend serves health checks and can be extended later if needed
