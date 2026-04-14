import React from 'react';
import { 
  Code, 
  Server, 
  Database, 
  Cloud, 
  Activity, 
  Sparkles, 
  Users 
} from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { portfolioData } from '../data/mock';

const Skills = () => {
  const { skills } = portfolioData;

  const skillCategories = [
    {
      title: "Languages & Runtime",
      icon: Code,
      items: skills.languages,
      color: "cyan"
    },
    {
      title: "Backend & APIs",
      icon: Server,
      items: skills.backend,
      color: "teal"
    },
    {
      title: "Databases",
      icon: Database,
      items: skills.databases,
      color: "blue"
    },
    {
      title: "Cloud & Infrastructure",
      icon: Cloud,
      items: skills.cloud,
      color: "cyan"
    },
    {
      title: "Observability",
      icon: Activity,
      items: skills.observability,
      color: "teal"
    },
    {
      title: "AI & Emerging Tech",
      icon: Sparkles,
      items: skills.ai,
      color: "blue"
    },
    {
      title: "Leadership",
      icon: Users,
      items: skills.leadership,
      color: "cyan"
    }
  ];

  const colorClasses = {
    cyan: {
      bg: "bg-cyan-100",
      text: "text-cyan-600",
      border: "border-cyan-300",
      hover: "hover:bg-cyan-50"
    },
    teal: {
      bg: "bg-teal-100",
      text: "text-teal-600",
      border: "border-teal-300",
      hover: "hover:bg-teal-50"
    },
    blue: {
      bg: "bg-blue-100",
      text: "text-blue-600",
      border: "border-blue-300",
      hover: "hover:bg-blue-50"
    }
  };

  return (
    <section id="skills" className="py-24 px-6 bg-white">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Technical Expertise
          </h2>
          <div className="w-20 h-1 bg-cyan-600 mx-auto rounded-full"></div>
          <p className="text-lg text-slate-600 mt-6 max-w-2xl mx-auto">
            Comprehensive skill set spanning modern backend technologies, cloud infrastructure, and team leadership
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            const colors = colorClasses[category.color];
            
            return (
              <Card 
                key={index}
                className="border-0 shadow-md hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <CardContent className="p-6">
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
                    <div className={`p-2 ${colors.bg} rounded-lg`}>
                      <Icon className={colors.text} size={20} />
                    </div>
                    <h3 className="font-semibold text-slate-900">
                      {category.title}
                    </h3>
                  </div>

                  {/* Skills List */}
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill, idx) => (
                      <Badge
                        key={idx}
                        variant="outline"
                        className={`${colors.border} ${colors.text} ${colors.hover} transition-colors`}
                      >
                        {skill.name}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <Card className="border-0 bg-gradient-to-r from-cyan-50 to-teal-50 shadow-md max-w-3xl mx-auto">
            <CardContent className="p-8">
              <h3 className="font-semibold text-slate-900 text-xl mb-3">
                Core Competencies
              </h3>
              <p className="text-slate-600 leading-relaxed">
                System Architecture • Performance Engineering • Distributed Systems • Microservices Design • 
                Observability & Monitoring • Team Leadership & Mentoring • Cross-functional Collaboration • 
                Infrastructure as Code • Cloud-Native Development • AI/LLM Integration
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Skills;
