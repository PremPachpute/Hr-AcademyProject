import React from "react";
import { Eye, Heart, Shield } from "lucide-react";

const Vision = () => {
  const values = [
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Transparent",
      description: "Open and honest in all our dealings",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Humble",
      description: "Grounded approach to professional growth",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Resilient",
      description: "Building strength through challenges",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-700 to-teal-700 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Vision & Values
          </h2>
          <div className="w-20 h-1 bg-white mx-auto mb-12"></div>

          <div className="mb-16">
            <h3 className="text-2xl font-semibold mb-4">Our Vision</h3>
            <p className="text-xl text-blue-100">
              "Impacting life by creating limitless opportunities."
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4 text-white">
                  {value.icon}
                </div>
                <h4 className="text-xl font-semibold mb-2">{value.title}</h4>
                <p className="text-blue-100">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className=" rounded-2xl p-8 md:p-12">
        <p className="text-lg leading-relaxed text-justify text-blue-100 max-w-4xl mx-auto px-4">
          Vjeera reskilling institute works extensively in the area of skill
          enhancement and youth employability. Hundreds of young professionals
          every year accelerate their careers by undertaking its wide range of
          certification programmes. These programmes are delivered through 100%
          practical approach by an experienced team of industry experts. Vjeera
          has successfully partnered with Times Group through which it provides
          executive education for working professionals from premium management
          institutes. Vjeera provides consulting in the area of Sales,
          Marketing, Business Development, Inside Sales, Sales Excellence
          through experts with decades of experience across sectors and
          industries.
        </p>
      </div>
    </section>
  );
};

export default Vision;
