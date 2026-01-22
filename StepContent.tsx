
import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

interface StepProps {
  step: number;
  onNext: () => void;
  onCelebrate: () => void;
  isFinalSequence: boolean;
}

const StepContent: React.FC<StepProps> = ({ step, onNext, onCelebrate, isFinalSequence }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardRef.current) {
      const elements = cardRef.current.querySelectorAll('.stagger-item');
      gsap.fromTo(elements, 
        { opacity: 0, y: 30, scale: 0.95 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 0.9, 
          stagger: 0.12, 
          ease: 'back.out(1.4)', 
          delay: 0.1 
        }
      );
    }
  }, [step]);

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="text-center">
            <div className="text-7xl mb-10 pulsate inline-block stagger-item">❤️</div>
            <h1 className="playfair text-6xl md:text-8xl font-bold mb-6 text-gradient stagger-item leading-tight">Hey Beautiful,</h1>
            <p className="text-xl md:text-2xl text-white/70 mb-12 stagger-item leading-relaxed font-light">
              I built a little world for you, just to bring a smile to your face on your special day.
            </p>
            <button onClick={onNext} className="btn-gradient px-12 py-5 rounded-full font-bold text-white text-xl stagger-item tracking-wide shadow-2xl">
              Let's Begin
            </button>
          </div>
        );
      case 2:
        return (
          <div className="text-center">
            <div className="text-7xl mb-10 stagger-item">🎉</div>
            <h1 className="playfair text-6xl md:text-8xl font-bold mb-6 text-gradient stagger-item leading-tight">Happy Birthday!</h1>
            <p className="text-xl md:text-2xl text-white/70 mb-12 stagger-item leading-relaxed font-light">
              Another year of you making the world brighter. Your existence is a gift, and I'm so lucky to witness it.
            </p>
            <button onClick={onNext} className="btn-gradient px-12 py-5 rounded-full font-bold text-white text-xl stagger-item tracking-wide shadow-2xl">
              There's more...
            </button>
          </div>
        );
      case 3:
        return (
          <div>
            <h2 className="playfair text-5xl md:text-6xl font-bold mb-12 text-center text-gradient stagger-item">A Few Things I Adore About You</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              <div className="md:col-span-2 glass p-10 rounded-[2rem] stagger-item border border-white/10 hover:border-pink-500/30 transition-all duration-500 group">
                <h3 className="text-pink-400 font-bold text-3xl mb-4 group-hover:text-pink-300 transition-colors">✨ Your Unmatched Kindness</h3>
                <p className="text-white/60 text-xl leading-relaxed">The genuine warmth you show to everyone is something truly rare and beautiful. It's inspiring.</p>
              </div>
              <div className="glass p-10 rounded-[2rem] stagger-item border border-white/10 hover:border-pink-500/30 transition-all duration-500 group">
                <h3 className="text-pink-400 font-bold text-2xl mb-4 group-hover:text-pink-300 transition-colors">😊 That Smile</h3>
                <p className="text-white/60 text-lg leading-relaxed">A literal work of art. It can turn any grey day into a masterpiece of light.</p>
              </div>
              <div className="glass p-10 rounded-[2rem] stagger-item border border-white/10 hover:border-pink-500/30 transition-all duration-500 group">
                <h3 className="text-pink-400 font-bold text-2xl mb-4 group-hover:text-pink-300 transition-colors">🌟 Your Radiant Spirit</h3>
                <p className="text-white/60 text-lg leading-relaxed">Your passion for life is infectious. You make everything feel exciting and full of possibility.</p>
              </div>
            </div>
            <div className="text-center">
              <button onClick={onNext} className="btn-gradient px-12 py-5 rounded-full font-bold text-white text-xl stagger-item tracking-wide shadow-2xl">
                Remember this?
              </button>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="flex flex-col items-center">
            <h2 className="playfair text-5xl md:text-6xl font-bold mb-12 text-gradient stagger-item">That One Time...</h2>
            
            <Polaroid staggerItem />
            
            <p className="text-center text-white/70 mt-14 mb-10 max-w-lg stagger-item text-xl leading-relaxed font-light">
              Every moment with you feels like a scene from a movie I'd watch on repeat for the rest of my life.
            </p>
            <button onClick={onNext} className="btn-gradient px-12 py-5 rounded-full font-bold text-white text-xl stagger-item tracking-wide shadow-2xl">
              One last thing...
            </button>
          </div>
        );
      case 5:
        return (
          <div className="text-center">
            <div className="text-7xl mb-10 stagger-item">🎂</div>
            <h1 className="playfair text-6xl md:text-8xl font-bold mb-6 text-gradient stagger-item leading-tight">My Wish For You</h1>
            <p className="text-xl md:text-2xl text-white/70 mb-12 stagger-item leading-relaxed font-light">
              May the next year bring you all the love, success, and pure happiness you so rightfully deserve. May your dreams soar higher than ever.
            </p>
            
            {isFinalSequence && (
               <div id="final-message" className="mb-14 py-6" ref={(el) => {
                 if (el) {
                   gsap.fromTo(el, 
                     { opacity: 0, scale: 0.8, y: 30 },
                     { opacity: 1, scale: 1, y: 0, duration: 1.2, ease: 'elastic.out(1, 0.5)' }
                   );
                 }
               }}>
                  <h2 className="playfair text-4xl md:text-6xl font-bold text-pink-300 drop-shadow-[0_0_20px_rgba(244,114,182,0.6)]">
                    Happy Birthday, Ankita! ❤️
                  </h2>
               </div>
            )}

            {!isFinalSequence ? (
              <button onClick={onCelebrate} className="btn-gradient px-14 py-7 rounded-full font-black text-white text-2xl stagger-item tracking-[0.2em] uppercase hover:scale-110 active:scale-95 transition-all duration-300 shadow-[0_10px_40px_rgba(236,72,153,0.4)]">
                Celebrate!
              </button>
            ) : (
              <div className="text-white/30 italic text-base mt-10 stagger-item animate-pulse tracking-widest uppercase">
                Forever rooting for you.
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div 
      ref={cardRef} 
      className="glass p-12 md:p-20 rounded-[4rem] w-full max-w-3xl mx-auto border border-white/20 shadow-[0_25px_100px_rgba(0,0,0,0.6)] relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-pink-500/30 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
      {renderStep()}
    </div>
  );
};

const Polaroid: React.FC<{ staggerItem?: boolean }> = ({ staggerItem }) => {
  const polaroidRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!polaroidRef.current) return;
    const rect = polaroidRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    
    gsap.to(polaroidRef.current, {
      rotateY: x * 18,
      rotateX: -y * 18,
      scale: 1.08,
      duration: 0.5,
      ease: 'power2.out'
    });
  };

  const handleMouseLeave = () => {
    gsap.to(polaroidRef.current, {
      rotateY: -3,
      rotateX: 0,
      scale: 1,
      duration: 1.2,
      ease: 'elastic.out(1, 0.4)'
    });
  };

  return (
    <div 
      ref={polaroidRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`polaroid bg-[#fdfdfd] p-6 pb-20 shadow-[0_30px_70px_rgba(0,0,0,0.7)] transition-all duration-300 w-80 md:w-96 border border-gray-100 transform -rotate-3 cursor-pointer select-none ${staggerItem ? 'stagger-item' : ''}`}
    >
      <div className="aspect-[4/5] bg-neutral-900 overflow-hidden relative shadow-inner border border-gray-200">
         <img 
          src="https://lh3.googleusercontent.com/d/14pDXrtBOHbKvhyjzjTJ8mB4eYv5pfY5Y" 
          alt="Memory" 
          className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110 saturate-[0.85] contrast-[1.05]"
          onError={(e) => {
            // Fallback high-quality placeholder if the Drive ID is restricted
            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&q=80&w=800";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
      </div>
      <div className="mt-10 text-center text-gray-800 font-bold playfair italic text-3xl tracking-tight opacity-90">
        favorite memory.
      </div>
      {/* Decorative Polaroid "tape" or subtle texture can be added here if needed */}
    </div>
  );
};

export default StepContent;
