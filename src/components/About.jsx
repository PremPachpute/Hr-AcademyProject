import React from "react";
import { Award, Users, TrendingUp } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Story
            </h2>
            <div className="w-20 h-1 bg-blue-700 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Award className="w-8 h-8 text-blue-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                ISO 9001:2015 Certified
              </h3>
              <p className="text-gray-600">
                Quality assurance in all our training programs
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-4">
                <Users className="w-8 h-8 text-teal-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Expert Faculty
              </h3>
              <p className="text-gray-600">
                Industry professionals with real-world experience
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
                <TrendingUp className="w-8 h-8 text-orange-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Proven Results
              </h3>
              <p className="text-gray-600">
                Successful placements across global organizations
              </p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
            <p className="text-lg text-gray-700 leading-relaxed">
              <strong>Vijeera</strong> is one of the most admired talent
              transformational and reskilling organisations enabling sustainable
              business and organisational culture impact. An ISO 9001:2015
              certified company, its mission is to improve business productivity
              and enhance leadership development across the organisation. It is
              providing 360-degree training solutions from entry-level to senior
              management. It imparts highly engaging corporate training,
              workshops and coaching services with a clear focus on results
              while developing holistic learning for the participants.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
