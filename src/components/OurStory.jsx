import React, { useEffect, useRef, useState } from 'react';

const OurStory = () => {
  const [visibleItems, setVisibleItems] = useState([]);
  const sectionRef = useRef(null);

  const timeline = [
    {
      title: "The First Time I Saw You",
      description: "I remember the exact moment our eyes met. Time seemed to slow down, and I knew something special was about to begin.",
      emoji: "✨"
    },
    {
      title: "Getting to Know You",
      description: "Every conversation with you felt like discovering a new favorite song. Your laugh became my favorite sound.",
      emoji: "💫"
    },
    {
      title: "Falling for You",
      description: "Somewhere between all our talks and shared moments, I realized you weren't just someone special - you were everything.",
      emoji: "🌟"
    },
    {
      title: "Right Now",
      description: "Here I am, gathering all my courage to ask you something that's been on my mind and in my heart.",
      emoji: "💝"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setVisibleItems((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.2 }
    );

    const items = sectionRef.current?.querySelectorAll('.timeline-item');
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50" ref={sectionRef}>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600" style={{ fontFamily: "'Dancing Script', cursive" }}>
          Our Story
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-300 to-pink-300 hidden md:block"></div>

          {timeline.map((item, index) => (
            <div
              key={index}
              data-index={index}
              className={`timeline-item mb-12 flex flex-col md:flex-row items-center transition-all duration-700 ${
                visibleItems.includes(index) ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
              }`}
            >
              {/* Content */}
              <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:order-2 md:pl-12'}`}>
                <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
                  <h3 className="text-2xl font-semibold mb-3 text-gray-800" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Center emoji */}
              <div className="w-full md:w-2/12 flex justify-center my-4 md:my-0">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-3xl shadow-lg z-10">
                  {item.emoji}
                </div>
              </div>

              {/* Spacer */}
              <div className={`hidden md:block w-5/12 ${index % 2 === 0 ? 'md:order-2' : ''}`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurStory;
