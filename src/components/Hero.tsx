import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Magnetic from './Magnetic';
import { ArrowDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const textContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.25,
    }
  }
};

const textItemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] as any }
  }
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.4, ease: [0.76, 0, 0.24, 1] as any, delay: 0.45 }
  }
};

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Parallax effects for the giant background text
  const xLeftText = useTransform(scrollY, [0, 800], [0, -180]);
  const xRightText = useTransform(scrollY, [0, 800], [0, 180]);
  const opacityFade = useTransform(scrollY, [0, 500], [1, 0]);
  const scaleImage = useTransform(scrollY, [0, 800], [1, 1.05]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen bg-primary-dark pt-24 md:pt-32 flex flex-col justify-between overflow-hidden"
    >
      {/* Grid Guidelines (Editorial aesthetic) */}
      <div className="grid-guidelines" />

      {/* Floating Geometric Elements (Four-point editorial stars) */}
      <div className="absolute top-[18%] left-[8%] z-20 pointer-events-none animate-bounce" style={{ animationDuration: '4s' }}>
        <svg viewBox="0 0 24 24" className="w-8 h-8 fill-accent">
          <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
        </svg>
      </div>
      <div className="absolute bottom-[25%] right-[10%] z-20 pointer-events-none animate-pulse" style={{ animationDuration: '3s' }}>
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-light-accent opacity-60">
          <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
        </svg>
      </div>
      <div className="absolute top-[40%] right-[32%] z-20 pointer-events-none animate-pulse" style={{ animationDuration: '6s' }}>
        <div className="w-3 h-3 rounded-full bg-accent" />
      </div>

      {/* Giant Decorative Parallax Background Typography */}
      <div className="absolute inset-0 flex flex-col justify-center pointer-events-none select-none z-0 overflow-hidden">
        <motion.h1
          style={{ x: xLeftText, opacity: opacityFade }}
          className="font-serif font-extrabold text-[12vw] leading-none uppercase tracking-tighter text-stroke-accent opacity-15 whitespace-nowrap"
        >
          SWATHIKA SWATHIKA SWATHIKA
        </motion.h1>
        <motion.h1
          style={{ x: xRightText, opacity: opacityFade }}
          className="font-serif font-extrabold text-[12vw] leading-none uppercase tracking-tighter text-stroke-accent opacity-15 whitespace-nowrap mt-4"
        >
          FRONTEND DEVELOPER FRONTEND DEVELOPER
        </motion.h1>
      </div>

      {/* Main Magazine Frame Layout */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex-grow grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10 py-12">
        
        {/* Left Column: Heading and Info */}
        <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1 text-left">
          <motion.div
            variants={textContainerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <motion.div variants={textItemVariants} className="inline-block px-4 py-1.5 rounded-full border border-light-accent/20 bg-secondary/30 text-light-accent text-[10px] font-sans font-bold tracking-widest uppercase">
              CSE Student
            </motion.div>
            
            <motion.h1 variants={textItemVariants} className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-[3.75rem] font-bold leading-[1.12] text-accent tracking-tight">
              Building intuitive <br />
              digital experiences <br />
              with thoughtful design <br />
              <span className="text-light-accent/40 dark:text-light-accent/30">and clean code.</span>
            </motion.h1>

            <motion.p variants={textItemVariants} className="font-sans text-base sm:text-lg md:text-xl text-light-accent/80 max-w-xl md:max-w-2xl leading-relaxed">
              I'm a Computer Science Engineering student passionate about frontend development, turning ideas into responsive, engaging web experiences that balance creativity with performance.
            </motion.p>

            {/* CTA Buttons - Capsule design */}
            <motion.div variants={textItemVariants} className="flex flex-wrap gap-4 pt-4">
              <Magnetic strength={0.2}>
                <button
                  onClick={() => scrollToSection('projects')}
                  className="px-8 py-3.5 rounded-full bg-accent hover:bg-light-accent text-primary-dark font-sans font-bold text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer shadow-md flex items-center gap-1.5"
                >
                  View Work <span className="text-base leading-none">→</span>
                </button>
              </Magnetic>

              <Magnetic strength={0.2}>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-8 py-3.5 rounded-full border border-light-accent/35 hover:border-accent text-accent font-sans font-bold text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer"
                >
                  Contact
                </button>
              </Magnetic>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Column: Profile Image in Editorial Frame */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            className="relative w-72 h-96 sm:w-80 sm:h-[450px] lg:w-96 lg:h-[500px]"
          >
            {/* Background offset block */}
            <div className="absolute -inset-2 bg-secondary border border-light-accent/25 rounded-2xl transform rotate-2 z-0 shadow-xl" />

            {/* Photo frame container */}
            <motion.div
              style={{ scale: scaleImage }}
              className="absolute inset-0 bg-secondary/40 border border-light-accent/20 rounded-2xl overflow-hidden shadow-2xl z-10 group"
            >
              <img
                src="/profile_photo.jpeg"
                alt="Swathika S - Profile Photo"
                className="w-full h-full object-cover transition-transform duration-700 ease-in-out scale-105 group-hover:scale-100"
              />
              
              {/* Overlay styling elements */}
              <div className="absolute inset-0 bg-gradient-to-t from-accent/15 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                <div>
                  <p className="text-[10px] font-sans tracking-widest uppercase text-accent/60">Based In</p>
                  <p className="text-xs font-sans font-bold text-accent">India</p>
                </div>
                <div className="flex gap-2">
                  <a href="https://github.com/swathikasivagurunathan747-hub" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-primary-dark/90 flex items-center justify-center border border-light-accent/25 hover:border-accent text-accent hover:opacity-90 transition-colors">
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a href="https://www.linkedin.com/in/swathika-s-38841a329/" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-primary-dark/90 flex items-center justify-center border border-light-accent/25 hover:border-accent text-accent hover:opacity-90 transition-colors">
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

      </div>

      {/* Scroll Down Indicator */}
      <div className="w-full flex justify-center pb-8 z-10">
        <Magnetic strength={0.3}>
          <button
            onClick={() => scrollToSection('about')}
            className="group flex flex-col items-center gap-2 cursor-pointer outline-none"
          >
            <span className="text-[10px] font-sans tracking-widest uppercase text-light-accent/60 group-hover:text-accent transition-colors">
              Scroll Down
            </span>
            <div className="w-10 h-10 rounded-full border border-light-accent/20 group-hover:border-accent flex items-center justify-center text-light-accent group-hover:text-accent transition-all duration-300 bg-secondary/20 group-hover:scale-110">
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </div>
          </button>
        </Magnetic>
      </div>

    </section>
  );
}
