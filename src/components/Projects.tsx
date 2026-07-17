import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Tilt from './Tilt';
import Magnetic from './Magnetic';

export default function Projects() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(err => {
        console.log("Autoplay blocked by browser, trying fallback play:", err);
      });
    }
  }, []);
  // Fade-in animation definitions
  const fadeInVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' as const },
    },
  };

  const techStack = ['React', 'TypeScript', 'Tailwind', 'Framer Motion', 'Vercel'];

  return (
    <section
      id="projects"
      className="relative bg-bg-light py-16 md:py-20 overflow-hidden"
    >
      {/* Editorial Decorative text in background */}
      <div className="absolute top-[20%] left-[-2%] pointer-events-none select-none z-0">
        <h2 className="font-serif font-extrabold text-[15vw] leading-none uppercase text-stroke-dark opacity-[0.03] whitespace-nowrap">
          WORK WORK WORK
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="text-left flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-accent tracking-tight">
              Featured <span className="text-light-accent italic font-normal">Projects</span>
            </h2>
            <div className="w-16 h-1 bg-accent mt-4" />
          </div>
          <p className="font-sans text-base sm:text-lg md:text-[1.15rem] text-light-accent/80 max-w-lg leading-relaxed text-left md:text-right">
            A selection of projects that showcase my passion for building responsive, user-focused, and visually engaging web experiences.
          </p>
        </div>

        {/* Featured Project Layout (Awwwards design) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInVariants}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 pt-8 items-center"
        >
          {/* Left Column: Large Media Showcase Frame */}
          <div className="lg:col-span-7">
            <Tilt>
              <div className="bg-white dark:bg-zinc-900 border border-light-accent/15 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:border-accent/35 transition-all duration-500 group relative">
                {/* Video Aspect ratio frame */}
                <div className="relative aspect-[16/10] overflow-hidden bg-secondary/40">
                  <video
                    ref={videoRef}
                    src="/video_upcheck.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </Tilt>
          </div>

          {/* Right Column: Project details */}
          <div className="lg:col-span-5 flex flex-col justify-center text-left space-y-6">
            <div>

              <h3 className="font-sans text-3xl sm:text-4xl font-extrabold text-accent tracking-tight leading-none">
                UpCheck
              </h3>
              <p className="font-sans text-sm sm:text-base text-light-accent font-semibold mt-2">
                Smart Aquaculture Monitoring Platform
              </p>
            </div>

            <p className="font-sans text-sm sm:text-base text-light-accent/80 leading-relaxed">
              UpCheck is a modern web platform designed to support smart aquaculture through IoT-powered monitoring, real-time analytics, educational resources, surveys, polls, and community engagement.
            </p>

            {/* Tech stack tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {techStack.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-secondary text-[10px] sm:text-xs font-sans font-semibold tracking-wider text-light-accent border border-light-accent/10"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Live Demo CTA */}
            <div className="pt-4">
              <Magnetic strength={0.15}>
                <a
                  href="https://upcheck-website-umber.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent hover:bg-light-accent text-primary-dark rounded-full text-xs font-sans font-bold uppercase tracking-widest transition-all duration-300 shadow-md"
                >
                  Live Demo <ArrowUpRight className="w-4 h-4" />
                </a>
              </Magnetic>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
