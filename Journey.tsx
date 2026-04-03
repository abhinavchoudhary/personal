import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, Briefcase, Leaf, Sofa, Building2, X } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface WorkDetail {
  company: string;
  role: string;
  icon: React.ReactNode;
  bgColor: string;
  timeline: string;
  location: string;
  mission: string;
  reflection: string;
  highlights: string[];
}

const workExperiences: WorkDetail[] = [
  {
    company: "VARKA Consulting",
    role: "Consultant & Marketing Lead",
    icon: <Leaf className="w-6 h-6 text-on-secondary-container" />,
    bgColor: "bg-secondary-container",
    timeline: "12/2023 – 03/2026",
    location: "Bengaluru",
    mission: "A boutique management consultancy focused on sustainable growth.",
    reflection: "At VARKA, I've had the privilege of working with founders to navigate the complexities of scaling their ventures. My time here has been defined by a deep dive into human-centric strategy, where I blend analytical rigor with a genuine curiosity for the stories behind the numbers. It's about building businesses that aren't just efficient, but also have a soul.",
    highlights: []
  },
  {
    company: "Urban Ladder",
    role: "Process Excellence",
    icon: <Sofa className="w-6 h-6 text-on-primary-container" />,
    bgColor: "bg-primary-container",
    timeline: "04/2022 – 11/2023",
    location: "Bengaluru",
    mission: "Indias leading omni channel furniture and home decor brand.",
    reflection: "My journey at Urban Ladder was a masterclass in operational excellence and design thinking. I focused on optimizing supply chain logistics during a period of rapid growth, ensuring that the promise of a beautiful home reached every customer seamlessly. It was here that I truly learned the value of detail and the impact of a well-orchestrated process on the human experience.",
    highlights: []
  },
  {
    company: "MEC+",
    role: "Business Analyst",
    icon: <Building2 className="w-6 h-6 text-tertiary" />,
    bgColor: "bg-tertiary-container",
    timeline: "08/2020 – 03/2022",
    location: "Gurugram",
    mission: "A global management consultancy specializing in large scale corporate strategy.",
    reflection: "Starting my career at MEC provided me with a solid foundation in business fundamentals and strategic analysis. I worked across diverse industries, from manufacturing to retail, helping organizations solve their most pressing structural challenges. This role taught me how to listen first, analyze second, and always keep the broader human context in mind when designing solutions.",
    highlights: []
  }
];

export default function Journey() {
  return (
    <section className="bg-surface-container-low py-32 rounded-[3rem] mx-4" id="work">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          <div className="md:col-span-4">
            <h2 className="font-headline text-5xl tracking-tighter mb-6">my path so far</h2>
            <p className="text-on-surface-variant leading-relaxed">
              just a simple look at where i've been, from engineering school to learning the ropes of business and design.
            </p>
          </div>
          
          <div className="md:col-span-8 space-y-16">
            {/* Education Section */}
            <div className="relative pl-12 border-l border-outline-variant/30">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary-container border-2 border-primary" />
              <span className="text-xs uppercase tracking-widest text-primary font-bold">learning</span>
              
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
                <EducationCard 
                  title="MBA — ISB (2026 - present)"
                  subtitle="Indian School of Business"
                  image="https://lh3.googleusercontent.com/aida-public/AB6AXuCd5H6U8i6oUdBkrFUL3J9hl6bhHpuHi3oyJLTNQxVdwvkKUF3HE_2Tb6eUsOQFovf7c_dI00E0qsbBlN21yeQYNGDzXrtL9TtPQ1xMa8SmD7J3vrx012ZOCA0BvQpxtmPPHhx3bVcqgbQ1n5CJbxpJzj1ywGToLPzpP_XRcp7dhhHMnjgqHA1vaywnkMF0EoRifGlvNVAiFmERPETDLZw55Ul50UK7_uw8KsW66GytOQf57kUANCT9NLQVZLHO4c7i8lV98wisxkJU"
                />
                <EducationCard 
                  title="BE — Thapar (2016 - 2020)"
                  subtitle="Thapar Institute of Engineering"
                  image="https://lh3.googleusercontent.com/aida-public/AB6AXuBbZxSdsN5Sg8LGFqSUWDIaw0qa5bMvxmFUUSRl4DEOt330QEAeTJm4srVpkir5PiZszktOqnigdwIthZuDbARSvfUszjMJjiV6a_ji3NVdHsH6Kp8-_5-n2w5gUpz27n3A2miqjRxTy5lVXgDU55HUwkXKTV_ZoNo4-146mTchB8ihevYK2EPxcxgzj7SioraiwaoEOvq5cKHmLLqcY7C6lEr6gbaXX6LC35VxFCpseFbk6_-nV5wh1aq-GvTdUntd3-T9hadquWtG"
                />
              </div>
            </div>

            {/* Work Section */}
            <div className="relative pl-12 border-l border-outline-variant/30">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-secondary-container border-2 border-secondary" />
              <span className="text-xs uppercase tracking-widest text-secondary font-bold">where i've been</span>
              
              <div className="mt-8 space-y-8">
                {workExperiences.map((work) => (
                  <div key={work.company}>
                    <WorkItem work={work} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EducationCard({ title, subtitle, image }: { title: string, subtitle: string, image: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-surface-container-lowest p-8 rounded-xl shadow-sm"
    >
      <h4 className="font-headline text-xl mb-2">{title}</h4>
      <p className="text-on-surface-variant text-sm">{subtitle}</p>
      <div className="mt-6 rounded-lg w-full h-32 overflow-hidden bg-surface-container">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover opacity-80"
          referrerPolicy="no-referrer"
        />
      </div>
    </motion.div>
  );
}

function WorkItem({ work }: { work: WorkDetail }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-outline-variant/10"
    >
      <div className="flex items-start gap-6 mb-8">
        <div className={cn("w-16 h-16 rounded-full flex items-center justify-center shrink-0", work.bgColor)}>
          {work.icon}
        </div>
        <div>
          <h4 className="font-headline text-2xl tracking-tight">{work.company}</h4>
          <p className="text-on-surface-variant font-medium">{work.role}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 mb-8">
        <div>
          <h5 className="text-[10px] font-bold uppercase tracking-widest text-on-surface/40 mb-1">Timeline</h5>
          <p className="text-sm font-medium">{work.timeline}</p>
        </div>
        <div>
          <h5 className="text-[10px] font-bold uppercase tracking-widest text-on-surface/40 mb-1">Location</h5>
          <p className="text-sm font-medium">{work.location}</p>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h5 className="text-[10px] font-bold uppercase tracking-widest text-on-surface/40 mb-2">The Mission</h5>
          <p className="text-on-surface-variant leading-relaxed text-sm">
            {work.mission}
          </p>
        </div>
        
        <div>
          <h5 className="text-[10px] font-bold uppercase tracking-widest text-on-surface/40 mb-2">Reflection</h5>
          <p className="text-on-surface-variant leading-relaxed italic text-sm">
            "{work.reflection}"
          </p>
        </div>
      </div>
    </motion.div>
  );
}

