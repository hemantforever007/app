import React, { useState } from 'react';
import { Sparkles, Gauge, Server, DollarSign, Network } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
import { portfolioData } from '../data/mock';

const Projects = () => {
  const { projects } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('all');

  const categoryIcons = {
    'AI/ML': Sparkles,
    'Performance': Gauge,
    'Infrastructure': Server,
    'Optimization': DollarSign,
    'Architecture': Network
  };

  const categories = ['all', ...new Set(projects.map(p => p.category))];

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 px-6 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Featured Projects & Impact
          </h2>
          <div className="w-20 h-1 bg-cyan-600 mx-auto rounded-full"></div>
          <p className="text-lg text-slate-600 mt-6 max-w-2xl mx-auto">
            Key initiatives that drove measurable business outcomes at scale
          </p>
        </div>

        {/* Category Filter */}
        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="mb-12">
          <TabsList className="flex flex-wrap justify-center gap-2 bg-transparent h-auto">
            {categories.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="px-6 py-2 rounded-full data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
              >
                {category === 'all' ? 'All Projects' : category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => {
            const IconComponent = categoryIcons[project.category] || Network;
            return (
              <Card 
                key={project.id}
                className="border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 overflow-hidden group"
              >
                {/* Category Badge & Icon */}
                <div className="h-2 bg-gradient-to-r from-cyan-500 to-teal-500"></div>
                
                <CardHeader className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-2xl mb-2 text-slate-900 group-hover:text-cyan-600 transition-colors">
                        {project.title}
                      </CardTitle>
                      <Badge variant="secondary" className="mb-3">
                        {project.company}
                      </Badge>
                    </div>
                    <div className="p-3 bg-cyan-100 rounded-xl shrink-0 group-hover:bg-cyan-200 transition-colors">
                      <IconComponent className="text-cyan-600" size={24} />
                    </div>
                  </div>
                  
                  <CardDescription className="text-slate-600 text-base">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Technologies */}
                  <div>
                    <h4 className="text-sm font-semibold text-slate-700 mb-2">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <Badge 
                          key={idx} 
                          variant="outline"
                          className="border-cyan-300 text-cyan-700 hover:bg-cyan-50"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Impact */}
                  <div className="pt-4 border-t border-slate-100">
                    <h4 className="text-sm font-semibold text-slate-700 mb-2">Impact:</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {project.impact}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
