import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface TiltProps {
  children: React.ReactNode;
  className?: string;
}

export default function Tilt({ children, className = '' }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Position is mapped from 0 to 1 across the width and height of the element
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  // Create spring-softened values for rotation based on the current position
  // When y goes from 0 (top) to 1 (bottom), it tilts from 12deg down to -12deg (rotateX)
  // When x goes from 0 (left) to 1 (right), it tilts from -12deg to 12deg (rotateY)
  const rotateX = useSpring(useTransform(y, [0, 1], [10, -10]), { damping: 20, stiffness: 180 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-10, 10]), { damping: 20, stiffness: 180 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    x.set(mouseX / rect.width);
    y.set(mouseY / rect.height);
  };

  const handleMouseLeave = () => {
    // Reset to center
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: 1200,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
