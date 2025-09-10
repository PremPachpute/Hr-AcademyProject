import React from 'react';
import { Play } from 'lucide-react';

const VideoSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Inside Our Corporate Training
          </h2>
          <div className="w-20 h-1 bg-blue-700 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="order-2 md:order-1">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex items-center mb-4">
                <Play className="w-6 h-6 text-blue-700 mr-2" />
                <h3 className="text-xl font-semibold text-gray-900">Training Experience</h3>
              </div>
              <div className="relative bg-gray-900 rounded-lg overflow-hidden">
                <video 
                  controls 
                  className="w-full h-64 object-cover"
                  poster="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800"
                >
                  <source src="activity.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">What Our Students Say</h3>
              <blockquote className="text-lg text-gray-600 italic leading-relaxed mb-6">
                "It will be a great option for you if you want to strengthen your concepts 
                while also having practical learning opportunities. The teachers are very 
                helpful and always ready to guide students through their learning journey."
              </blockquote>
              <div className="flex items-center">
                <img 
                  src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop" 
                  alt="Student testimonial" 
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <p className="font-semibold text-gray-900">Sarah Johnson</p>
                  <p className="text-gray-600">HR Professional</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;