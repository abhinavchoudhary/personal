import { motion, AnimatePresence } from 'motion/react';
import { Linkedin, Instagram, Mail, Music, Film } from 'lucide-react';
import { useState, useEffect } from 'react';

const heroImages = [
  "https://abhinavchoudhary.in/wp-content/uploads/2026/02/Copy-of-DSC_01732-2048x2048.jpeg",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDdyGg2Zdw5mvmZwxEZre2KxdDmwDK2QWIuXch0LAeG1x8G44tleKxbaHN2sE1chgHCxP_DZpmfCnEMu46XkehX-k-_1A2WcuBcgPUUaCeVEghHL1Ye-RfZGNE15PdNq99iPL-Wn7X6P2-tLm86X_8ZQOKRFyf7fbSIdpc4d7b_VjpKuqJIMMPH0cMDX_hCCbS78F7iHeQHs9WaaeSDlVV6QigYgqHUlouI4Vr4qFRZZm3WSu7E8LSwuI3-6_N8ja3EBXirpH6QziKz",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBV7oNoe4yqyue3vJvF_e6LFfcFYo7y12j2tKSnVv4XNYEMLf0d3oNMhTSQoOW4GCelRSNiv8HTDJNJDLc6eKITC_Eik0RFWzOTisjhIDyMTjGFITnvxOI_R5Zi8SIkruD9Eel9TAU-tXR9DpiOWxjQ8XCZtzk0-pLZ-kelGI53yB4i4d-4Mex8VKBGbCt1sREcULj5n06ZjoMiWdJfiDOnqmginwD3DNzkuRwW_hFBI1ugV85z81ofnjTg6Fg-XVcOFmaKoo4M42hq",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBKc4GYbK8HImAy2XMieRQGrqGqAHTMgw555quKubi7FDHRnOp-YdsPRxdfWIDzwTuD282rgmw1s3a9Z4dvmC2kBStBNUhYdScVRV6KCk3plVbbLS1UpreJWFVTPieilsezXYKCsx6dzrHN6DZU7pTdXqZbZyHGKYhiiUfgpGrMw18NTDusZ6cuuXeWJMA2JWCArdejskEPIsIGhhxj9s06s86oK2NwMWEziJSJsOgq0v9U-qD4IQqK2qg3IGfoEN3JvTXFDcS17hGU",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDZH09t6-1-LYzXLNtuxfn0sP3mqhDzW6QH_IxjHsW3EqeJrEM82JxjtI4LIMHXaxH_QRqX8bvUrol8Pd3zrBrEBFc0BLDDlEAwTnVc6xQeJBOSXTy9FgzO34gOpKFxLkF65wYFibLy6gX-hUBvHC6_GZhH5z9yoAs_lmJJuI6De7KFLuiyBYsiICEQrfGGhg2XSblJGsUilCbFoxVAyuKgyxTu6p3I1YozIOG8Da96NbSo_7QBqlEY8SJdfTNa1FQ8c_9vj6fM2wB_"
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const socialLinks = [
    { icon: <Linkedin className="w-5 h-5" />, href: "https://www.linkedin.com/in/abhinavchoudhary1020/", label: "LinkedIn" },
    { icon: <Music className="w-5 h-5" />, href: "https://open.spotify.com/user/motherfuckingstarboy-us?si=97bdc9bcd2f542f0", label: "Spotify" },
    { icon: <Instagram className="w-5 h-5" />, href: "https://www.instagram.com/anonchoudhary/", label: "Instagram" },
    { icon: <Mail className="w-5 h-5" />, href: "mailto:abhinav-choudhary@hotmail.com", label: "Email" },
    { icon: <Film className="w-5 h-5" />, href: "https://letterboxd.com/abhinavchoudhar/", label: "Letterboxd" },
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 mb-32 pt-32">
      <div className="flex flex-col md:flex-row items-center gap-16">
        <div className="w-full md:w-5/12 relative group">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="aspect-[4/5] rounded-xl overflow-hidden hero-gradient relative shadow-xl"
          >
            <AnimatePresence mode="wait">
              <motion.img 
                key={currentIndex}
                src={heroImages[currentIndex]} 
                alt={`Hero Image ${currentIndex + 1}`} 
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8 }}
                className="w-full h-full object-cover mix-blend-multiply"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
          </motion.div>

          {/* Thumbnails */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-2 p-2 bg-surface/80 backdrop-blur-md rounded-full shadow-lg border border-outline-variant/20">
            {heroImages.map((img, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-12 h-12 rounded-full overflow-hidden border-2 transition-all duration-300 ${
                  currentIndex === i ? 'border-primary scale-110 shadow-md' : 'border-transparent opacity-60 hover:opacity-100 hover:scale-105'
                }`}
              >
                <img 
                  src={img} 
                  alt={`Thumbnail ${i + 1}`} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>
        </div>
        
        <div className="w-full md:w-7/12 flex flex-col justify-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xs uppercase tracking-[0.2em] text-primary font-bold mb-4"
          >
            
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-headline text-6xl md:text-8xl leading-[0.9] tracking-tighter text-on-surface mb-8"
          >
            hi, hello, namaste! <br />
            <span className="text-primary/30 italic font-light">i'm abhinav</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-on-surface-variant max-w-lg leading-relaxed text-lg mb-8"
          >
            Welcome to my personal corner of the web!
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex gap-6"
          >
            {socialLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="text-on-surface-variant hover:text-primary transition-colors p-2 bg-surface-container-low rounded-full shadow-sm"
                aria-label={link.label}
              >
                {link.icon}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
