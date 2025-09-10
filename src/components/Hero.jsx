import React from "react";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Impacting life by creating
            <span className="text-blue-700 block">limitless opportunities</span>
          </h1>

          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            Transform your career with our practical HR training, expert
            coaching, and certification programs delivered by industry
            professionals.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => scrollToSection("courses")}
              className="bg-blue-700 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-800 transition"
            >
              Explore Programs
              <ArrowRight className="inline ml-2 w-4 h-4" />
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="border border-blue-700 text-blue-700 px-6 py-3 rounded-md font-medium hover:bg-blue-700 hover:text-white transition"
            >
              Learn More
            </button>
          </div>
        </div>

        {/* Static Image */}
        <div>
          <img
            src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=600"
            alt="HR training session"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
