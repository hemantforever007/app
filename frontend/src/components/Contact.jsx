import React from 'react';
import { Mail, Phone, Linkedin, MapPin, ExternalLink, Download } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { portfolioData } from '../data/mock';

const Contact = () => {
  const { personal, resumePdfUrl } = portfolioData;

  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: personal.email,
      href: `mailto:${personal.email}`,
      color: "cyan"
    },
    {
      icon: Phone,
      label: "Phone",
      value: personal.phone,
      href: `tel:${personal.phone}`,
      color: "teal"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/hkk840",
      href: `https://${personal.linkedin}`,
      color: "blue"
    },
    {
      icon: MapPin,
      label: "Location",
      value: personal.location,
      href: null,
      color: "cyan"
    }
  ];

  const colorClasses = {
    cyan: "bg-cyan-100 text-cyan-600 hover:bg-cyan-200",
    teal: "bg-teal-100 text-teal-600 hover:bg-teal-200",
    blue: "bg-blue-100 text-blue-600 hover:bg-blue-200"
  };

  return (
    <section id="contact" className="py-24 px-6 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Let's Connect
          </h2>
          <div className="w-20 h-1 bg-cyan-600 mx-auto rounded-full"></div>
          <p className="text-lg text-slate-600 mt-6 max-w-2xl mx-auto">
            Open to Staff/Principal Engineer roles where technical depth and delivery ownership matter. 
            Let's discuss how I can contribute to your team.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            const isClickable = method.href !== null;
            
            return (
              <Card 
                key={index}
                className="border-0 shadow-md hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl shrink-0 transition-colors ${colorClasses[method.color]}`}>
                      <Icon size={24} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-slate-900 mb-1">
                        {method.label}
                      </h3>
                      {isClickable ? (
                        <a
                          href={method.href}
                          target={method.label === 'LinkedIn' ? '_blank' : undefined}
                          rel={method.label === 'LinkedIn' ? 'noopener noreferrer' : undefined}
                          className="text-cyan-600 hover:text-cyan-700 transition-colors break-all inline-flex items-center gap-1"
                        >
                          <span>{method.value}</span>
                          {method.label === 'LinkedIn' && <ExternalLink size={14} />}
                        </a>
                      ) : (
                        <p className="text-slate-600">{method.value}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Card */}
        <Card className="border-0 bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-xl">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-3">
              Ready to Build Something Great?
            </h3>
            <p className="text-cyan-50 mb-6 text-lg">
              {personal.availability}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-white text-cyan-600 hover:bg-slate-50 px-8 py-6 text-lg font-medium rounded-xl shadow-lg"
              >
                <a href={`mailto:${personal.email}`}>
                  <Mail className="mr-2" size={20} />
                  Send Email
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-medium rounded-xl"
              >
                <a href={resumePdfUrl} download="Hemant_Kaushik_Resume.pdf">
                  <Download className="mr-2" size={20} />
                  Download Resume
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-medium rounded-xl"
              >
                <a 
                  href={`https://${personal.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="mr-2" size={20} />
                  View LinkedIn
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Availability Note */}
        <div className="mt-8 text-center">
          <p className="text-slate-500 italic">
            Currently seeking opportunities • Response time: Within 24 hours
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
