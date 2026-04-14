import React from 'react';
import { Code2, Rocket, Users, TrendingUp } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { portfolioData } from '../data/mock';

const About = () => {
  const { about, impactHighlights } = portfolioData;

  const values = [
    {
      icon: Code2,
      title: "Technical Excellence",
      description: "Deep expertise in system architecture, performance engineering, and building scalable distributed systems"
    },
    {
      icon: Rocket,
      title: "Innovation",
      description: "Actively integrating cutting-edge technologies like LLM workflows into production systems"
    },
    {
      icon: Users,
      title: "Leadership",
      description: "Proven track record of mentoring teams and fostering engineering excellence across organizations"
    },
    {
      icon: TrendingUp,
      title: "Business Impact",
      description: "Connecting technical solutions to measurable business outcomes and organizational growth"
    }
  ];

  return (
    <section id="about" className="py-24 px-6 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-cyan-600 mx-auto rounded-full"></div>
        </div>

        {/* Main Content */}
        <div className="space-y-12">
          {/* Story */}
          <div className="space-y-6 text-lg text-slate-600 leading-relaxed max-w-4xl mx-auto">
            <p>{about.intro}</p>
            <p>{about.passion}</p>
            <p className="text-cyan-700 font-medium">{about.seeking}</p>
          </div>

          {/* Impact Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-12">
            {impactHighlights.map((highlight, index) => (
              <div 
                key={index}
                className="text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-4xl md:text-5xl font-bold text-cyan-600 mb-2">
                  {highlight.metric}
                </div>
                <div className="text-sm text-slate-600 font-medium">
                  {highlight.description}
                </div>
              </div>
            ))}
          </div>

          {/* Values Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card 
                  key={index}
                  className="border-0 shadow-md hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-cyan-100 rounded-xl shrink-0">
                        <Icon className="text-cyan-600" size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-2 text-lg">
                          {value.title}
                        </h3>
                        <p className="text-slate-600">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
