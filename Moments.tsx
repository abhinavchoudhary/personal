import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const moments = [
  {
    title: "Dawn in the Valley",
    location: "Himachal Pradesh, 2023",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDdyGg2Zdw5mvmZwxEZre2KxdDmwDK2QWIuXch0LAeG1x8G44tleKxbaHN2sE1chgHCxP_DZpmfCnEMu46XkehX-k-_1A2WcuBcgPUUaCeVEghHL1Ye-RfZGNE15PdNq99iPL-Wn7X6P2-tLm86X_8ZQOKRFyf7fbSIdpc4d7b_VjpKuqJIMMPH0cMDX_hCCbS78F7iHeQHs9WaaeSDlVV6QigYgqHUlouI4Vr4qFRZZm3WSu7E8LSwuI3-6_N8ja3EBXirpH6QziKz"
  },
  {
    title: "The Workspace",
    location: "Mumbai, 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBV7oNoe4yqyue3vJvF_e6LFfcFYo7y12j2tKSnVv4XNYEMLf0d3oNMhTSQoOW4GCelRSNiv8HTDJNJDLc6eKITC_Eik0RFWzOTisjhIDyMTjGFITnvxOI_R5Zi8SIkruD9Eel9TAU-tXR9DpiOWxjQ8XCZtzk0-pLZ-kelGI53yB4i4d-4Mex8VKBGbCt1sREcULj5n06ZjoMiWdJfiDOnqmginwD3DNzkuRwW_hFBI1ugV85z81ofnjTg6Fg-XVcOFmaKoo4M42hq"
  },
  {
    title: "Morning Rituals",
    location: "Studio Session",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKc4GYbK8HImAy2XMieRQGrqGqAHTMgw555quKubi7FDHRnOp-YdsPRxdfWIDzwTuD282rgmw1s3a9Z4dvmC2kBStBNUhYdScVRV6KCk3plVbbLS1UpreJWFVTPieilsezXYKCsx6dzrHN6DZU7pTdXqZbZyHGKYhiiUfgpGrMw18NTDusZ6cuuXeWJMA2JWCArdejskEPIsIGhhxj9s06s86oK2NwMWEziJSJsOgq0v9U-qD4IQqK2qg3IGfoEN3JvTXFDcS17hGU"
  }
];

export default function Moments() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-32 bg-on-surface text-surface overflow-hidden" id="photos">
      <div className="max-w-7xl mx-auto px-8 mb-16 flex justify-between items-end">
        <div>
          <h2 className="font-headline text-5xl tracking-tighter">through the view finder</h2>
          <p className="text-surface/60 mt-4">just a few of my clicked frames</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => scroll('left')}
            className="w-12 h-12 rounded-full border border-surface/20 flex items-center justify-center hover:bg-surface hover:text-on-surface transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="w-12 h-12 rounded-full border border-surface/20 flex items-center justify-center hover:bg-surface hover:text-on-surface transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-8 px-8 overflow-x-auto no-scrollbar pb-12 scroll-smooth"
      >
        {moments.map((moment, index) => (
          <div 
            key={index}
            className="min-w-[80vw] md:min-w-[40vw] aspect-[16/10] bg-surface-container rounded-xl overflow-hidden relative shrink-0 group"
          >
            <img 
              src={moment.image} 
              alt={moment.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-on-surface/20 to-transparent p-8 flex flex-col justify-end">
              <p className="text-xl font-headline italic">{moment.title}</p>
              <span className="text-xs opacity-60 uppercase tracking-widest mt-1">{moment.location}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
