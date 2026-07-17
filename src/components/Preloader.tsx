import { useEffect, useState } from 'react';
import { motion, useMotionValue, animate } from 'framer-motion';

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const count = useMotionValue(0);
  const [displayCount, setDisplayCount] = useState("00");

  useEffect(() => {
    // Animates count value from 0 to 100 fluidly over 2.5 seconds
    const controls = animate(count, 100, {
      duration: 2.5,
      ease: [0.76, 0, 0.24, 1], // premium cubic-bezier easing (InOut)
      onUpdate: (latest) => {
        const num = Math.floor(latest);
        setDisplayCount(num === 100 ? "100" : num.toString().padStart(2, '0'));
      },
      onComplete: () => {
        // At 100%, briefly pause for 300ms before fading away
        const timer = setTimeout(() => {
          onComplete();
        }, 300);
        return () => clearTimeout(timer);
      }
    });

    return () => controls.stop();
  }, [count, onComplete]);

  // Premium slide left exit animation
  const slideLeft = {
    initial: {
      x: 0,
    },
    exit: {
      x: "-100vw",
      transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] as any }
    }
  };

  return (
    <motion.div
      variants={slideLeft}
      initial="initial"
      exit="exit"
      className="fixed inset-0 z-[100] bg-[#0A0A0A] flex items-center justify-center select-none pointer-events-auto"
    >
      <div className="relative overflow-hidden h-[30vw] min-h-[150px] flex items-center justify-center select-none">
        <motion.h2 
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          className="font-sans text-[26vw] md:text-[18vw] font-black text-white leading-none tracking-tight select-none"
          style={{ fontFamily: '"Inter", sans-serif' }}
        >
          {displayCount}
        </motion.h2>
      </div>
    </motion.div>
  );
}
