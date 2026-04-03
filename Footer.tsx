import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full py-12 mt-24 bg-surface-container-low">
      <div className="flex flex-col md:flex-row justify-between items-center px-8 max-w-7xl mx-auto space-y-4 md:space-y-0">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <span className="text-lg font-bold text-primary font-headline">alex</span>
          <p className="text-on-surface/70 text-sm mt-1">
            © 2024 alex. just me, building things with heart.
          </p>
        </div>
        
        <div className="flex space-x-8">
          <FooterLink href="#">linkedin</FooterLink>
          <FooterLink href="#">substack</FooterLink>
          <FooterLink href="#">email</FooterLink>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string, children: React.ReactNode }) {
  return (
    <a 
      href={href} 
      className="text-on-surface/70 hover:text-primary transition-all text-sm tracking-wide font-medium"
    >
      {children}
    </a>
  );
}
