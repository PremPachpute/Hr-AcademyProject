import React, { useState, useRef } from 'react';

const TheQuestion = () => {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [noButtonText, setNoButtonText] = useState("No");
  const [showCelebration, setShowCelebration] = useState(false);
  const [noClickCount, setNoClickCount] = useState(0);
  const noButtonRef = useRef(null);

  const noButtonTexts = [
    "No",
    "Are you sure?",
    "Really?",
    "Think again...",
    "Please? 🥺",
    "One more chance?",
    "You're breaking my heart 💔",
    "Final answer?",
    "Come on... 😢"
  ];

  const handleNoHover = () => {
    const randomX = Math.random() * (window.innerWidth - 200) - (window.innerWidth / 2 - 100);
    const randomY = Math.random() * 200 - 100;
    
    setNoButtonPosition({ x: randomX, y: randomY });
    
    if (noClickCount < noButtonTexts.length - 1) {
      setNoClickCount(prev => prev + 1);
      setNoButtonText(noButtonTexts[noClickCount + 1]);
    }
  };

  const handleYesClick = () => {
    setShowCelebration(true);
    
    // Create confetti effect
    const colors = ['#ff69b4', '#ff1493', '#ff69b4', '#ffc0cb', '#ff6b9d'];
    const confettiCount = 100;
    
    for (let i = 0; i < confettiCount; i++) {
      createConfetti(colors[Math.floor(Math.random() * colors.length)]);
    }
  };

  const createConfetti = (color) => {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = color;
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.top = '-10px';
    confetti.style.opacity = '1';
    confetti.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
    confetti.style.transition = 'all 3s ease-out';
    confetti.style.zIndex = '9999';
    confetti.style.pointerEvents = 'none';
    
    document.body.appendChild(confetti);
    
    setTimeout(() => {
      confetti.style.top = window.innerHeight + 'px';
      confetti.style.left = (parseInt(confetti.style.left) + (Math.random() - 0.5) * 500) + 'px';
      confetti.style.opacity = '0';
      confetti.style.transform = 'rotate(' + (Math.random() * 720) + 'deg)';
    }, 10);
    
    setTimeout(() => {
      confetti.remove();
    }, 3000);
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-pink-100 via-rose-100 to-purple-100 relative overflow-hidden">
      {/* Animated background hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-200 opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${30 + Math.random() * 40}px`,
              animation: `pulse ${2 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          >
            ♥
          </div>
        ))}
      </div>

      <div className="max-w-3xl mx-auto text-center z-10">
        {!showCelebration ? (
          <>
            <div className="mb-8 text-8xl animate-bounce">
              💍
            </div>
            <h2 className="text-5xl md:text-7xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600" style={{ fontFamily: "'Dancing Script', cursive" }}>
              Will You Be My Girlfriend?
            </h2>
            <p className="text-xl md:text-2xl text-gray-700 mb-12 leading-relaxed" style={{ fontFamily: "'Poppins', sans-serif" }}>
              You make my world brighter, my days better, and my heart fuller. 
              I can't imagine my life without you in it. So here's my question...
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center relative min-h-[100px]">
              <button
                onClick={handleYesClick}
                className="px-12 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-2xl font-semibold rounded-full shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 transform hover:from-pink-600 hover:to-rose-600"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                Yes! 💕
              </button>

              <button
                ref={noButtonRef}
                onMouseEnter={handleNoHover}
                onTouchStart={handleNoHover}
                className="px-12 py-4 bg-gray-300 text-gray-700 text-2xl font-semibold rounded-full shadow-lg transition-all duration-200 absolute sm:relative"
                style={{ 
                  fontFamily: "'Poppins', sans-serif",
                  transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
                }}
              >
                {noButtonText}
              </button>
            </div>

            <p className="mt-8 text-sm text-gray-500 italic" style={{ fontFamily: "'Poppins', sans-serif" }}>
              (Hint: The "No" button is a bit shy... just like I was before asking you this 😊)
            </p>
          </>
        ) : (
          <div className="animate-fadeIn">
            <div className="text-9xl mb-8 animate-bounce">
              🎉
            </div>
            <h2 className="text-6xl md:text-8xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 animate-pulse" style={{ fontFamily: "'Dancing Script', cursive" }}>
              YES!!!
            </h2>
            <p className="text-2xl md:text-3xl text-gray-700 mb-6" style={{ fontFamily: "'Poppins', sans-serif" }}>
              You just made me the happiest person alive! 💖
            </p>
            <p className="text-xl text-gray-600 mb-8" style={{ fontFamily: "'Poppins', sans-serif" }}>
              I promise to make you smile every single day and cherish every moment we share together.
            </p>
            <div className="flex justify-center gap-4 text-6xl animate-pulse">
              ❤️ 💕 💖 💗 💝
            </div>
            <p className="mt-12 text-lg text-gray-600 italic" style={{ fontFamily: "'Poppins', sans-serif" }}>
              This is just the beginning of our beautiful story together...
            </p>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </section>
  );
};

export default TheQuestion;
