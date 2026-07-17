import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function MouseGlow() {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const springConfig = { damping: 35, stiffness: 150, mass: 0.6 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Subtract 200 (half of the 400px width) to center the glow on the cursor
      mouseX.set(e.clientX - 200);
      mouseY.set(e.clientY - 200);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="pointer-events-none fixed z-10 hidden md:block"
      style={{
        left: glowX,
        top: glowY,
        width: 400,
        height: 400,
        background: 'radial-gradient(circle, rgba(4, 178, 217, 0.15) 0%, rgba(4, 138, 191, 0.05) 40%, rgba(2, 8, 115, 0) 70%)',
      }}
    />
  );
}
