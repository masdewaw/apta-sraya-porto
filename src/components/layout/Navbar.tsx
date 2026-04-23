import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/button';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/85 backdrop-blur-xl border-b border-slate-200/60 shadow-sm' 
          : 'bg-transparent border-b border-transparent shadow-none'
      }`}
    >
      <nav className="container mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center shadow-inner">
            <span className="text-white font-bold text-sm leading-none">S</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">Sraya</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          <a href="#entity-logic" className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors relative group">
            Unified Profile
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full rounded-full"></span>
          </a>
          <a href="#features" className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors relative group">
            Ekosistem Karyawan
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full rounded-full"></span>
          </a>
          <a href="#cv-generator" className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors relative group">
            Generator CV
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full rounded-full"></span>
          </a>
          <a href="#tech-stack" className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors relative group">
            Arsitektur
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full rounded-full"></span>
          </a>
        </div>

        <div className="flex items-center gap-4 relative z-10">
          <Button size="sm" className="shadow-md shadow-primary/20 rounded-md px-6 text-sm h-9 transition-transform hover:scale-[1.03] active:scale-95 duration-300">
            Coba Gratis
          </Button>
        </div>
      </nav>
    </motion.header>
  );
}
