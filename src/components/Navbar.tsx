import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Magnetic from './Magnetic';
import { GithubIcon, LinkedinIcon } from './Icons';
import { Sun, Moon } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Theme Sync effect
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { label: 'home', id: 'hero' },
    { label: 'about', id: 'about' },
    { label: 'skills', id: 'skills' },
    { label: 'works', id: 'projects' },
    { label: 'contact', id: 'contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.8 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-350 ${
        isScrolled
          ? 'py-5 bg-primary-dark/80 backdrop-blur-lg border-b border-light-accent/10 shadow-sm'
          : 'py-10 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Brand Logo matching Vigneshwar.R layout */}
        <Magnetic strength={0.15}>
          <button
            onClick={() => scrollToSection('hero')}
            className="font-sans font-black tracking-tight text-3xl text-accent hover:opacity-85 transition-opacity flex items-center gap-0.5 cursor-pointer outline-none"
          >
            SWATHIKA<span className="text-light-accent font-semibold">.S</span>
          </button>
        </Magnetic>

        {/* Nav Links + Icons + Theme Toggle */}
        <div className="hidden md:flex items-center gap-10">
          {/* Main Links */}
          <div className="flex items-center gap-8">
            {navItems.map((item) => (
              <Magnetic key={item.label} strength={0.2}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm font-sans font-bold tracking-widest uppercase text-light-accent hover:text-accent transition-colors cursor-pointer outline-none"
                >
                  {item.label}
                </button>
              </Magnetic>
            ))}
          </div>

          {/* Vertical Separator */}
          <div className="h-5 w-[1px] bg-light-accent/20" />

          {/* Social Icons */}
          <div className="flex items-center gap-5">
            <Magnetic strength={0.2}>
              <a
                href="https://github.com/swathikasivagurunathan747-hub"
                target="_blank"
                rel="noreferrer"
                className="text-light-accent hover:text-accent transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon className="w-[18px] h-[18px]" />
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a
                href="https://www.linkedin.com/in/swathika-s-38841a329/"
                target="_blank"
                rel="noreferrer"
                className="text-light-accent hover:text-accent transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-[18px] h-[18px]" />
              </a>
            </Magnetic>
          </div>

          {/* Theme Switcher Button resembling screenshot */}
          <Magnetic strength={0.2}>
            <button
              onClick={toggleTheme}
              className="flex items-center gap-1.5 px-5 py-2 rounded-full border border-light-accent/20 bg-secondary/10 hover:border-accent text-light-accent hover:text-accent font-sans text-xs font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer outline-none"
            >
              {theme === 'light' ? (
                <>
                  <Sun className="w-4 h-4" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </Magnetic>
        </div>

        {/* Mobile Navigation Trigger (Quick CTA) */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full border border-light-accent/20 text-light-accent"
          >
            {theme === 'light' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="text-[10px] tracking-widest uppercase font-bold text-accent border border-light-accent/35 px-4 py-2 rounded-full cursor-pointer hover:bg-secondary/10 transition-colors"
          >
            Contact
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
