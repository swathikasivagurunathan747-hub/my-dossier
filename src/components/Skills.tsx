import { motion } from 'framer-motion';
import { Layout, Terminal, Wrench } from 'lucide-react';
import Tilt from './Tilt';

export default function Skills() {
  const categories = [
    {
      title: 'Frontend Development',
      icon: <Layout className="w-5 h-5 text-accent" />,
      description: 'Engineering responsive, stateful, and interactive user interfaces.',
      skills: [
        { name: 'HTML' },
        { name: 'CSS' },
        { name: 'JavaScript' },
        { name: 'React' },
      ],
      gridClass: 'lg:col-span-1 lg:row-span-1',
    },
    {
      title: 'Programming Languages',
      icon: <Terminal className="w-5 h-5 text-accent" />,
      description: 'Logical computer science fundamentals and structured software engineering.',
      skills: [
        { name: 'Java' },
        { name: 'C' },
      ],
      gridClass: 'lg:col-span-1 lg:row-span-1',
    },
    {
      title: 'Tools & Ecosystem',
      icon: <Wrench className="w-5 h-5 text-accent" />,
      description: 'Industry-standard workflows, design utilities, and deployment pipelines.',
      skills: [
        { name: 'GitHub' },
        { name: 'Figma' },
        { name: 'VS Code' },
        { name: 'Vercel' },
      ],
      gridClass: 'lg:col-span-1 lg:row-span-1',
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut' as const },
    },
  };

  const skillBadgeVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: 'spring' as const, stiffness: 100, damping: 10 },
    },
  };

  return (
    <section
      id="skills"
      className="relative bg-primary-dark py-16 md:py-20 overflow-hidden"
    >
      <div className="grid-guidelines" />

      {/* Background outlined text */}
      <div className="absolute bottom-[5%] left-[-5%] pointer-events-none select-none z-0">
        <h2 className="font-serif font-extrabold text-[15vw] leading-none uppercase text-stroke-accent opacity-5 whitespace-nowrap">
          COMPETENCIES
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-left space-y-2">

          <h2 className="font-serif text-4xl md:text-5xl font-bold text-accent tracking-tight">
            Technical <span className="text-light-accent italic font-normal">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-accent mt-4" />
        </div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5 auto-rows-auto"
        >
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className={`${cat.gridClass} flex flex-col`}
            >
              <Tilt className="flex-grow flex flex-col">
                <div className="glass-panel rounded-2xl p-6 flex flex-col h-full hover:border-accent/40 transition-colors duration-500 group shadow-sm">
                  <div className="space-y-3">
                    
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-light-accent/10 pb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-secondary/80 dark:bg-secondary/20 flex items-center justify-center border border-light-accent/15">
                          {cat.icon}
                        </div>
                        <h3 className="font-sans text-xl md:text-2xl font-extrabold text-accent">
                          {cat.title}
                        </h3>
                      </div>
                      <span className="font-sans text-xs text-light-accent/50 font-bold">
                        [0{i + 1}]
                      </span>
                    </div>

                    <p className="font-sans text-sm text-light-accent/90 leading-relaxed">
                      {cat.description}
                    </p>

                  </div>

                  {/* Skills badges list */}
                  <motion.div 
                    variants={containerVariants}
                    className="flex flex-wrap gap-2 mt-4"
                  >
                    {cat.skills.map((skill, idx) => (
                      <motion.div
                        key={idx}
                        variants={skillBadgeVariants}
                        whileHover={{ y: -4, scale: 1.02 }}
                        className="flex items-center px-4 py-2 rounded-xl bg-secondary hover:bg-accent text-light-accent hover:text-primary-dark border border-light-accent/15 hover:border-accent transition-all duration-300 cursor-pointer shadow-sm"
                      >
                        <span className="font-sans text-sm font-semibold tracking-wide">
                          {skill.name}
                        </span>
                      </motion.div>
                    ))}
                  </motion.div>

                </div>
              </Tilt>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
