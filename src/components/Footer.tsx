import Magnetic from './Magnetic';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-primary-dark border-t border-light-accent/15 py-12 overflow-hidden">
      <div className="grid-guidelines" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Branding */}
        <Magnetic strength={0.15}>
          <div className="font-sans font-black tracking-tight text-lg text-accent cursor-default">
            SWATHIKA<span className="text-light-accent font-semibold">.S</span>
          </div>
        </Magnetic>

        {/* Copyright */}
        <div className="text-xs font-sans tracking-widest uppercase text-light-accent/60">
          &copy; {currentYear} // All rights reserved
        </div>
      </div>
    </footer>
  );
}
