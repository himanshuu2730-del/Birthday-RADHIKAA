
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import confetti from 'canvas-confetti';
import ThreeBackground from './components/ThreeBackground';
import ProgressBar from './components/ProgressBar';
import StepContent from './components/StepContent';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isFinalSequence, setIsFinalSequence] = useState(false);
  const totalSteps = 5;
  const containerRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<any>(null); // Ref for ThreeBackground to call exit animation

  const handleNext = () => {
    if (currentStep < totalSteps) {
      gsap.to(containerRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.5,
        ease: 'power2.inOut',
        onComplete: () => {
          setCurrentStep(prev => prev + 1);
          gsap.fromTo(containerRef.current, 
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
          );
        }
      });
    }
  };

  const handleCelebrate = useCallback(() => {
    setIsFinalSequence(true);
    
    // 1. Disable/Fade button handled in StepContent
    
    // 2. Confetti explosion
    const duration = 5 * 1000;
    const end = Date.now() + duration;

    // Burst from corners
    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 1 },
        colors: ['#ec4899', '#ef4444', '#f59e0b']
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 1 },
        colors: ['#ec4899', '#ef4444', '#3b82f6']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    // Emoji shower
    const scalar = 2;
    const heart = confetti.shapeFromText({ text: '❤️', scalar });
    const sparkle = confetti.shapeFromText({ text: '✨', scalar });
    const pinkHeart = confetti.shapeFromText({ text: '💖', scalar });

    const interval = setInterval(() => {
      if (Date.now() > end) {
        clearInterval(interval);
        return;
      }
      confetti({
        particleCount: 3,
        spread: 70,
        origin: { y: 0 },
        shapes: [heart, sparkle, pinkHeart],
        scalar
      });
    }, 250);

    // 3. Three.js Exit Animation
    if (backgroundRef.current) {
      backgroundRef.current.animateExit();
    }
  }, []);

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Background Layer 1: Aurora */}
      <div className="aurora-bg" />
      
      {/* Background Layer 2: 3D Hearts */}
      <ThreeBackground ref={backgroundRef} />

      {/* Persistent Progress Bar */}
      <ProgressBar current={currentStep} total={totalSteps} />

      {/* Content Area */}
      <main className="relative z-10 flex items-center justify-center min-h-screen px-4 md:px-0">
        <div 
          ref={containerRef}
          className="w-full max-w-2xl"
        >
          <StepContent 
            step={currentStep} 
            onNext={handleNext} 
            onCelebrate={handleCelebrate}
            isFinalSequence={isFinalSequence}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
