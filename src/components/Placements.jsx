import React from 'react';
import { MapPin, Building2, Globe } from 'lucide-react';

const Placements = () => {
  const placements = [
    {
      name: "Jelene Vicsovic",
      company: "EV Software",
      location: "Ireland",
      flag: "🇮🇪"
    },
    {
      name: "Adams Velga",
      company: "WSpring Software",
      location: "Montenegro",
      flag: "🇲🇪"
    },
    {
      name: "Aniket Jha",
      company: "Finland Bank",
      location: "Helsinki",
      flag: "🇫🇮"
    },
    {
      name: "Tamara Helsi",
      company: "EuroMachine",
      location: "Podgorica",
      flag: "🇲🇪"
    }
  ];

  return (
    <section id="placements" className="py-20 bg-gradient-to-br from-blue-50 to-teal-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Our Placed Students
          </h2>
          <div className="w-20 h-1 bg-blue-700 mx-auto"></div>
          <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto">
            Success stories from our graduates who have secured positions at leading companies worldwide
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {placements.map((placement, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">
                    {placement.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{placement.name}</h3>
                
                <div className="flex items-center justify-center mb-2">
                  <Building2 className="w-4 h-4 text-gray-500 mr-2" />
                  <span className="text-gray-600 text-sm">{placement.company}</span>
                </div>
                
                <div className="flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-gray-500 mr-2" />
                  <span className="text-gray-600 text-sm">{placement.location}</span>
                  <span className="ml-2 text-lg">{placement.flag}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center px-6 py-3 bg-blue-700 text-white rounded-lg">
            <Globe className="w-5 h-5 mr-2" />
            <span className="font-semibold">Global Placement Success</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Placements;