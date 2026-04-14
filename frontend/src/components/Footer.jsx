import React from 'react';
import { Heart } from 'lucide-react';
import { portfolioData } from '../data/mock';

const Footer = () => {
  const { personal } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 py-12 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left Side */}
          <div className="text-center md:text-left">
            <h3 className="text-white font-bold text-xl mb-2">
              {personal.name}
            </h3>
            <p className="text-slate-400">
              {personal.title} • Building scalable systems at production scale
            </p>
          </div>

          {/* Right Side */}
          <div className="text-center md:text-right">
            <p className="flex items-center justify-center md:justify-end gap-2 text-slate-400">
              Built with <Heart size={16} className="text-cyan-500 fill-cyan-500" /> and modern web technologies
            </p>
            <p className="text-sm text-slate-500 mt-2">
              © {currentYear} {personal.name}. All rights reserved.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 mt-8 pt-8">
          <p className="text-center text-slate-500 text-sm">
            Looking for a Principal/Staff Engineer who delivers technical excellence and business impact? 
            <a 
              href={`mailto:${personal.email}`}
              className="text-cyan-500 hover:text-cyan-400 transition-colors ml-1"
            >
              Let's talk.
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
