import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

export default function Navbar() {
  const navLinks = [
    { name: 'work', href: '#work' },
    { name: 'after-work', href: '#after-work' },
    { name: 'photos', href: '#photos' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav border-b border-outline-variant/10">
      <div className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <motion.a 
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold tracking-tighter text-primary font-headline hover:opacity-80 transition-opacity"
        >
          abhinav choudhary
        </motion.a>
        
        <div className="hidden md:flex space-x-12 items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-headline tracking-tight text-on-surface/60 font-medium hover:text-primary transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        <motion.a 
          href="mailto:abhinav-choudhary@hotmail.com"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-primary text-on-primary px-8 py-3 rounded-full font-medium hover:opacity-90 transition-all inline-block"
        >
          let's talk
        </motion.a>
      </div>
    </nav>
  );
}
