import React, { useEffect, useRef, useState } from 'react';

const ReasonsWhy = () => {
  const [visibleCards, setVisibleCards] = useState([]);
  const sectionRef = useRef(null);

  const reasons = [
    {
      title: "Your Smile",
      description: "It lights up my entire world and makes even the darkest days brighter.",
      gradient: "from-pink-400 to-rose-400"
    },
    {
      title: "Your Kindness",
      description: "The way you care for others shows the beautiful soul you have.",
      gradient: "from-purple-400 to-pink-400"
    },
    {
      title: "Your Laugh",
      description: "It's contagious, genuine, and my absolute favorite sound in the world.",
      gradient: "from-rose-400 to-orange-400"
    },
    {
      title: "Your Intelligence",
      description: "Every conversation with you teaches me something new and fascinating.",
      gradient: "from-violet-400 to-purple-400"
    },
    {
      title: "Your Presence",
      description: "Just being around you makes everything feel right and complete.",
      gradient: "from-fuchsia-400 to-pink-400"
    },
    {
      title: "Your Heart",
      description: "The way you love and care is something truly special and rare.",
      gradient: "from-pink-400 to-purple-400"
    },
    {
      title: "Your Dreams",
      description: "Your ambitions and passions inspire me to be a better person every day.",
      gradient: "from-rose-400 to-pink-400"
    },
    {
      title: "Simply You",
      description: "Everything about you, the little quirks and all, makes you perfectly imperfect.",
      gradient: "from-purple-400 to-rose-400"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setVisibleCards((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = sectionRef.current?.querySelectorAll('.reason-card');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50" ref={sectionRef}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-purple-600" style={{ fontFamily: "'Dancing Script', cursive" }}>
          Why I Love You
        </h2>
        <p className="text-center text-gray-600 text-lg mb-16 max-w-2xl mx-auto" style={{ fontFamily: "'Poppins', sans-serif" }}>
          There are countless reasons, but here are just a few that make my heart skip a beat...
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              data-index={index}
              className={`reason-card transition-all duration-700 transform ${
                visibleCards.includes(index) 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${(index % 4) * 100}ms` }}
            >
              <div className="bg-white rounded-2xl shadow-lg p-6 h-full hover:shadow-2xl hover:scale-105 transition-all duration-300 border-t-4 border-transparent hover:border-pink-400">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${reason.gradient} flex items-center justify-center mb-4 mx-auto`}>
                  <span className="text-2xl">💖</span>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-center text-gray-800" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  {reason.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-2xl text-gray-700 italic" style={{ fontFamily: "'Dancing Script', cursive" }}>
            And so many more reasons that words can't even capture...
          </p>
        </div>
      </div>
    </section>
  );
};

export default ReasonsWhy;
