import React from 'react';
import { Quote, Linkedin } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { portfolioData } from '../data/mock';

const Testimonials = () => {
  const { testimonials } = portfolioData;
  const featuredTestimonials = testimonials.filter(t => t.featured);

  return (
    <section id="testimonials" className="py-24 px-6 bg-white">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            What People Say
          </h2>
          <div className="w-20 h-1 bg-cyan-600 mx-auto rounded-full"></div>
          <p className="text-lg text-slate-600 mt-6 max-w-2xl mx-auto">
            Recommendations from colleagues and leaders I've worked with
          </p>
        </div>

        {/* Featured Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredTestimonials.map((testimonial) => (
            <Card 
              key={testimonial.id}
              className="border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 relative overflow-hidden"
            >
              {/* LinkedIn accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-600"></div>
              
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="mb-4">
                  <div className="inline-flex p-2 bg-cyan-100 rounded-lg">
                    <Quote className="text-cyan-600" size={20} />
                  </div>
                </div>

                {/* Testimonial Text */}
                <p className="text-slate-600 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>

                {/* Author Info */}
                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900 mb-1">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-slate-600 mb-2">
                        {testimonial.title}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="text-xs border-cyan-300 text-cyan-700">
                          {testimonial.company}
                        </Badge>
                        <Badge variant="outline" className="text-xs border-slate-300 text-slate-600">
                          {testimonial.date}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-500 mt-2">
                        {testimonial.relationship}
                      </p>
                    </div>
                    <Linkedin className="text-blue-600 shrink-0" size={20} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Testimonials */}
        <div className="space-y-4">
          {testimonials.filter(t => !t.featured).map((testimonial) => (
            <Card 
              key={testimonial.id}
              className="border-0 shadow-md hover:shadow-lg transition-all"
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-blue-100 rounded-lg shrink-0">
                    <Linkedin className="text-blue-600" size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-3">
                      <div>
                        <h4 className="font-semibold text-slate-900">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-slate-600">
                          {testimonial.title} • {testimonial.company}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          {testimonial.relationship} • {testimonial.date}
                        </p>
                      </div>
                    </div>
                    <p className="text-slate-600 italic">
                      "{testimonial.text}"
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* LinkedIn CTA */}
        <div className="mt-12 text-center">
          <p className="text-slate-600 mb-4">
            Want to see more recommendations?
          </p>
          <a
            href="https://linkedin.com/in/hkk840"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors shadow-md hover:shadow-lg"
          >
            <Linkedin size={20} />
            View LinkedIn Profile
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
