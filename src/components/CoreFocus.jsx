import React from 'react';
import { Building, Users, TrendingUp, Award, BookOpen } from 'lucide-react';

const CoreFocus = () => {
  const focusAreas = [
    {
      icon: <Building className="w-8 h-8" />,
      title: "Corporate Training",
      description: "Comprehensive training programs for organizational development"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "One-on-One & Team Coaching",
      description: "Personalized coaching for individual and team growth"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Sales & Leadership Consulting",
      description: "Strategic consulting for sales excellence and leadership"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Certification Programs",
      description: "Professional certifications for young professionals"
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Executive Education",
      description: "Premium executive programs from top institutes"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Core Focus Areas
          </h2>
          <div className="w-20 h-1 bg-blue-700 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {focusAreas.map((area, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4 text-blue-700">
                {area.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{area.title}</h3>
              <p className="text-gray-600 leading-relaxed">{area.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreFocus;