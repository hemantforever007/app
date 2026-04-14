import React from 'react';
import { Building2, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { portfolioData } from '../data/mock';

const Experience = () => {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-24 px-6 bg-white">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Professional Journey
          </h2>
          <div className="w-20 h-1 bg-cyan-600 mx-auto rounded-full"></div>
          <p className="text-lg text-slate-600 mt-6 max-w-2xl mx-auto">
            12+ years of building and scaling distributed systems across global product companies
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-cyan-600 via-cyan-400 to-cyan-200"></div>

          {/* Experience Items */}
          <div className="space-y-12">
            {experience.map((job, index) => (
              <div 
                key={job.id}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-cyan-600 rounded-full border-4 border-white shadow-lg z-10"></div>

                {/* Content Card */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <Card className="border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                    <CardContent className="p-6">
                      {/* Company & Position */}
                      <div className="mb-4">
                        <div className="flex items-start gap-3 mb-3">
                          <div className="p-2 bg-cyan-100 rounded-lg shrink-0">
                            <Building2 className="text-cyan-600" size={20} />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-xl text-slate-900 mb-1">
                              {job.company}
                            </h3>
                            <p className="font-semibold text-cyan-600">
                              {job.position}
                            </p>
                          </div>
                        </div>

                        {/* Meta Info */}
                        <div className="flex flex-wrap gap-3 text-sm text-slate-500">
                          <div className="flex items-center gap-1">
                            <Calendar size={14} />
                            <span>{job.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin size={14} />
                            <span>{job.location}</span>
                          </div>
                        </div>

                        {job.type && (
                          <Badge variant="secondary" className="mt-3">
                            {job.type}
                          </Badge>
                        )}
                      </div>

                      {/* Highlights */}
                      <div className="space-y-2">
                        {job.highlights.map((highlight, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle2 
                              className="text-cyan-600 shrink-0 mt-0.5" 
                              size={16} 
                            />
                            <p className="text-slate-600 text-sm leading-relaxed">
                              {highlight}
                            </p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block w-5/12"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Earlier Career Note */}
        <div className="mt-16 text-center">
          <Card className="border-0 bg-slate-50 shadow-sm max-w-3xl mx-auto">
            <CardContent className="p-6">
              <p className="text-slate-600">
                <span className="font-semibold text-slate-900">Earlier Career (2012-2018):</span> Progressed through senior engineering roles at Sagoon India, MediaAgility, BluePi Consulting, and Enabling Dimensions, working across Node.js, Angular, MongoDB, MySQL, and cloud-based systems.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;
