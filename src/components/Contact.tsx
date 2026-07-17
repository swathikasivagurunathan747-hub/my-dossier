import { motion } from 'framer-motion';
import { Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './Icons';
import Magnetic from './Magnetic';

export default function Contact() {
  const contactDetails = [
    {
      label: 'Write an email',
      value: 'swathika.official747@gmail.com',
      href: 'mailto:swathika.official747@gmail.com',
      icon: <Mail className="w-5 h-5 text-accent" />,
    },
    {
      label: 'LinkedIn profile',
      value: 'Swathika S',
      href: 'https://www.linkedin.com/in/swathika-s-38841a329/',
      icon: <LinkedinIcon className="w-5 h-5 text-accent" />,
    },
    {
      label: 'GitHub profile',
      value: 'github.com/swathikasivagurunathan747-hub',
      href: 'https://github.com/swathikasivagurunathan747-hub',
      icon: <GithubIcon className="w-5 h-5 text-accent" />,
    },
    {
      label: 'Current location',
      value: 'Tamil Nadu, India',
      href: '#',
      icon: <MapPin className="w-5 h-5 text-accent" />,
      isTextOnly: true,
    },
  ];

  return (
    <section
      id="contact"
      className="relative min-h-screen bg-primary-dark py-24 md:py-32 overflow-hidden flex items-center"
    >
      <div className="grid-guidelines" />

      {/* Decorative large outline typography in background */}
      <div className="absolute top-[15%] right-[-5%] pointer-events-none select-none z-0">
        <h2 className="font-serif font-extrabold text-[15vw] leading-none uppercase text-stroke-accent opacity-5 whitespace-nowrap">
          CONNECT CONNECT
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Huge Heading */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' as const }}
          className="lg:col-span-6 text-left space-y-6"
        >

          <h2 className="font-serif text-4xl md:text-5xl font-bold text-accent leading-tight tracking-tight">
            Get In <span className="text-light-accent italic font-normal">Touch</span>
          </h2>
          <div className="w-16 h-1 bg-accent" />
          <p className="font-sans text-base md:text-lg text-light-accent/80 max-w-lg leading-relaxed">
            I'm always excited to connect with fellow developers, designers, and recruiters. Whether it's an opportunity, collaboration, or simply a conversation about technology, I'd be happy to hear from you.
          </p>
        </motion.div>

        {/* Right Column: Contact Details Cards & Button */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' as const }}
          className="lg:col-span-6 text-left relative"
        >
          {/* Background offset card glow */}
          <div className="absolute -inset-4 bg-secondary/15 rounded-2xl filter blur-xl z-0" />
          
          <div className="relative z-10 glass-panel rounded-2xl p-8 md:p-12 space-y-8 border border-light-accent/15">
            <h3 className="font-sans text-2xl font-extrabold text-accent">
              Contact Details
            </h3>

            <div className="space-y-6">
              {contactDetails.map((item, idx) => (
                <div 
                  key={idx} 
                  className="flex items-center gap-4 py-3 border-b border-light-accent/15 hover:border-accent/40 transition-colors duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-secondary/85 dark:bg-secondary/20 flex items-center justify-center border border-light-accent/10">
                    {item.icon}
                  </div>
                  <div className="flex-grow">
                    <p className="font-sans text-[10px] font-bold tracking-widest uppercase text-light-accent/60">
                      {item.label}
                    </p>
                    {item.isTextOnly ? (
                      <p className="font-sans text-sm md:text-base font-semibold text-accent">
                        {item.value}
                      </p>
                    ) : (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="font-sans text-sm md:text-base font-semibold text-accent hover:text-light-accent transition-colors flex items-center gap-1.5"
                      >
                        {item.value} <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Premium Rounded Call-to-Action Button */}
            <div className="pt-4 flex justify-start">
              <Magnetic strength={0.25}>
                <a
                  href="mailto:swathika.official747@gmail.com"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-accent hover:bg-light-accent text-primary-dark rounded-full font-sans font-bold text-sm uppercase tracking-widest shadow-lg shadow-accent/20 transition-all duration-300"
                >
                  Send an Email
                  <Mail className="w-4 h-4" />
                </a>
              </Magnetic>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
