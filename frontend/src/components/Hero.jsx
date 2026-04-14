import React from 'react';
import { ArrowRight, MapPin, ExternalLink, Download } from 'lucide-react';
import { Button } from './ui/button';
import { portfolioData } from '../data/mock';

const Hero = () => {
  const { personal, summary, resumePdfUrl } = portfolioData;

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 pb-16 px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto max-w-5xl">
        <div className="space-y-8 text-center">
          {/* Greeting */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-50 rounded-full border border-cyan-200">
            <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-cyan-700">Available for opportunities</span>
          </div>

          {/* Name & Title */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight">
              {personal.name}
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-cyan-600">
              {personal.title}
            </h2>
            <p className="text-xl md:text-2xl text-slate-600 font-medium">
              {personal.tagline}
            </p>
          </div>

          {/* Summary */}
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            {summary}
          </p>

          {/* Location */}
          <div className="flex items-center justify-center gap-2 text-slate-500">
            <MapPin size={18} />
            <span>{personal.location}</span>
            <span className="text-slate-300">•</span>
            <span>{personal.availability}</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              onClick={() => scrollToSection('contact')}
              size="lg"
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-6 text-lg font-medium rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              Get in Touch
              <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-slate-300 text-slate-700 hover:border-cyan-600 hover:text-cyan-600 px-8 py-6 text-lg font-medium rounded-xl transition-all"
            >
              <a href={resumePdfUrl} download="Hemant_Kaushik_Resume.pdf">
                <Download className="mr-2" size={20} />
                Download Resume
              </a>
            </Button>
            <Button
              onClick={() => scrollToSection('projects')}
              variant="outline"
              size="lg"
              className="border-2 border-slate-300 text-slate-700 hover:border-cyan-600 hover:text-cyan-600 px-8 py-6 text-lg font-medium rounded-xl transition-all"
            >
              View Projects
            </Button>
          </div>

          {/* Quick Links */}
          <div className="flex items-center justify-center gap-6 pt-8">
            <a
              href={`https://${personal.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-600 hover:text-cyan-600 transition-colors"
            >
              <ExternalLink size={18} />
              <span className="font-medium">LinkedIn</span>
            </a>
            <span className="text-slate-300">•</span>
            <a
              href={`mailto:${personal.email}`}
              className="text-slate-600 hover:text-cyan-600 transition-colors font-medium"
            >
              {personal.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
