import { motion } from 'motion/react';
import { HelpCircle, Sparkles, PenTool, ArrowRight } from 'lucide-react';

export default function Curiosities() {
  return (
    <section className="py-32 max-w-7xl mx-auto px-8" id="after-work">
      <div className="mb-16">
        <span className="bg-tertiary-container text-tertiary px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
          things i love
        </span>
        <h2 className="font-headline text-5xl tracking-tighter mt-6">time after work</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Quiz Master Card */}
        <motion.div 
          whileHover={{ backgroundColor: 'rgba(248, 216, 219, 0.3)' }}
          className="md:col-span-2 md:row-span-2 bg-primary-container/20 p-12 rounded-xl flex flex-col justify-between group cursor-pointer transition-colors"
        >
          <div>
            <HelpCircle className="w-10 h-10 text-primary mb-6" />
            <h3 className="font-headline text-3xl mb-4">quiz master</h3>
            <p className="text-on-surface-variant text-lg leading-relaxed">
              i love finding curious questions that make people stop and think for a second.
            </p>
          </div>
          <div className="mt-12 flex justify-end">
            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
          </div>
        </motion.div>

        {/* Photography Card */}
        <div className="md:col-span-2 aspect-video overflow-hidden rounded-xl bg-surface-container relative group">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZH09t6-1-LYzXLNtuxfn0sP3mqhDzW6QH_IxjHsW3EqeJrEM82JxjtI4LIMHXaxH_QRqX8bvUrol8Pd3zrBrEBFc0BLDDlEAwTnVc6xQeJBOSXTy9FgzO34gOpKFxLkF65wYFibLy6gX-hUBvHC6_GZhH5z9yoAs_lmJJuI6De7KFLuiyBYsiICEQrfGGhg2XSblJGsUilCbFoxVAyuKgyxTu6p3I1YozIOG8Da96NbSo_7QBqlEY8SJdfTNa1FQ8c_9vj6fM2wB_" 
            alt="Photography" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/60 to-transparent p-8 flex items-end">
            <h3 className="font-headline text-2xl text-surface">photography</h3>
          </div>
        </div>

        {/* Collector Card */}
        <motion.div 
          whileHover={{ backgroundColor: 'rgba(187, 235, 241, 0.3)' }}
          className="bg-secondary-container/20 p-8 rounded-xl group cursor-pointer transition-colors"
        >
          <Sparkles className="w-6 h-6 text-secondary mb-4" />
          <h4 className="font-headline text-xl mb-2">collector</h4>
          <p className="text-sm text-on-surface-variant">Vintage stamps and untold stories.</p>
        </motion.div>

        {/* Graphic Design Card */}
        <motion.div 
          whileHover={{ backgroundColor: 'rgba(230, 230, 250, 0.3)' }}
          className="bg-tertiary-container/20 p-8 rounded-xl group cursor-pointer transition-colors"
        >
          <PenTool className="w-6 h-6 text-tertiary mb-4" />
          <h4 className="font-headline text-xl mb-2">graphic design</h4>
          <p className="text-sm text-on-surface-variant">Visualizing the invisible through code and color.</p>
        </motion.div>
      </div>
    </section>
  );
}
