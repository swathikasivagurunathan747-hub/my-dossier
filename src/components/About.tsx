import { motion } from 'framer-motion';

export default function About() {
  // Fade-in animation definitions
  const fadeInVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' as const },
    },
  };

  return (
    <section
      id="about"
      className="relative bg-bg-light py-16 md:py-20 overflow-hidden"
    >
      {/* Decorative large outline typography in background */}
      <div className="absolute top-[10%] right-[-5%] pointer-events-none select-none z-0">
        <h2 className="font-serif font-extrabold text-[15vw] leading-none uppercase text-stroke-dark opacity-5 whitespace-nowrap">
          ABOUT ME
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative z-10">
        
        {/* Left Column: Vertical Large Section Heading */}
        <div className="lg:col-span-4 text-left">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInVariants}
            className="sticky top-28"
          >

            <h2 className="font-serif text-4xl md:text-5xl font-bold text-accent mt-2 tracking-tight">
              About<br />
              <span className="text-light-accent font-normal italic">Me</span>
            </h2>
            <div className="w-16 h-1 bg-accent mt-6" />

            {/* Custom Slanted Video/Media Container */}
            <div className="mt-24 relative w-full aspect-[4/5] max-w-[280px]">
              {/* Slanted Shadow Card */}
              <div 
                className="absolute inset-0 bg-light-accent/5 border border-light-accent/10 rounded-2xl transform translate-x-2 translate-y-2 pointer-events-none"
                style={{ clipPath: 'polygon(0% 0%, 95% 0%, 65% 100%, 0% 100%)' }}
              />
              
              {/* Slanted Media Card */}
              <div 
                className="absolute inset-0 bg-secondary/80 border border-light-accent/15 rounded-2xl overflow-hidden flex flex-col items-center justify-center p-6 shadow-xl"
                style={{ clipPath: 'polygon(0% 0%, 95% 0%, 65% 100%, 0% 100%)' }}
              >
                {/* The Image Element */}
                <img
                  src="/code_image"
                  alt="Code Snippet Backdrop"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Visual Glass Overlay */}
                <div className="absolute inset-0 bg-accent/5 pointer-events-none" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Text & Educational Card Grid */}
        <div className="lg:col-span-8 space-y-12 text-left">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInVariants}
            className="space-y-6 max-w-2xl"
          >
            <p className="font-sans text-lg md:text-xl text-light-accent/90 leading-relaxed">
              I'm <span className="font-bold text-accent">Swathika Sivagurunathan</span>, a Computer Science Engineering student passionate about crafting modern, responsive, and user-centric web experiences. I enjoy transforming ideas into intuitive digital products through clean frontend development, thoughtful UI/UX design, and continuous learning. Whether I'm building interfaces or refining interactions, I strive to create experiences that are both visually engaging and technically sound.
            </p>
          </motion.div>

          {/* Timeline & Highlights Card (Asymmetrical editorial style block) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInVariants}
            className="relative max-w-3xl"
          >
            {/* Background overlapping element */}
            <div className="absolute -inset-2 bg-secondary rounded-2xl transform -rotate-1 z-0 border border-light-accent/15" />
            
            {/* The main solid block card (Striking dark card for editorial contrast) */}
            <div className="relative z-10 bg-zinc-950 dark:bg-zinc-900 border border-zinc-800 dark:border-zinc-800/85 rounded-2xl p-8 md:p-10 shadow-2xl">
              <h4 className="font-sans text-xl font-bold text-white tracking-tight mb-8">
                Timeline
              </h4>

              <div className="space-y-6">
                
                {/* 2024 — Present Header */}
                <div className="inline-block px-3 py-1 rounded bg-white/10 border border-white/5 text-[10px] sm:text-xs font-sans font-bold tracking-widest uppercase text-zinc-300">
                  2024 — Present
                </div>

                {/* Degree info */}
                <div className="space-y-1">
                  <p className="font-sans text-lg font-bold text-white leading-snug">
                    Bachelor of Engineering
                  </p>
                  <p className="font-sans text-sm text-zinc-300">
                    Computer Science & Engineering
                  </p>
                </div>

                {/* SVCE info separator */}
                <div className="w-12 h-[1px] bg-zinc-800 my-4" />

                {/* College Info */}
                <div className="space-y-1">
                  <p className="font-sans text-base font-semibold text-white">
                    Sri Venkateswara College of Engineering
                  </p>
                  <p className="font-sans text-sm text-zinc-400">
                    Currently pursuing my third year
                  </p>
                </div>

              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
