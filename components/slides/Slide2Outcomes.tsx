'use client';

import { motion } from 'motion/react';
import { Target, Globe, TrendingUp, Settings, Zap } from 'lucide-react';

export default function Slide2Outcomes() {
  const pointers = [
    {
      title: 'Versatile Applications',
      desc: 'Python is used in a wide range of fields, including web development, data science, fin-tech, health care and more.',
      icon: Globe,
      badgeStyle: 'text-indigo-700 bg-indigo-100/80 border border-indigo-200/50',
      iconStyle: 'bg-indigo-50 text-indigo-700 border border-indigo-200/50'
    },
    {
      title: 'Marketing & Sentiment',
      desc: 'Marketers can scrape online sources to determine consumer sentiment.',
      icon: TrendingUp,
      badgeStyle: 'text-emerald-700 bg-emerald-100/80 border border-emerald-200/50',
      iconStyle: 'bg-emerald-50 text-emerald-700 border border-emerald-200/50'
    },
    {
      title: 'Automation & Modeling',
      desc: 'Analysts can automate tasks and run advanced models, and programmers can export their code across different applications.',
      icon: Settings,
      badgeStyle: 'text-amber-700 bg-amber-100/80 border border-amber-200/50',
      iconStyle: 'bg-amber-50 text-amber-700 border border-amber-200/50'
    },
    {
      title: 'Accessible & Powerful',
      desc: 'Compared with other programming languages, it is also relatively easy to learn and a powerful skill to master in the modern business landscape.',
      icon: Zap,
      badgeStyle: 'text-rose-700 bg-rose-100/80 border border-rose-200/50',
      iconStyle: 'bg-rose-50 text-rose-700 border border-rose-200/50'
    }
  ];

  return (
    <section className="h-screen w-full min-w-full flex flex-col justify-center items-center relative overflow-hidden shrink-0 bg-slate-50 px-8">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-slate-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="z-10 w-full max-w-7xl mx-auto flex flex-col gap-8 md:gap-10">
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="flex items-center justify-center gap-2 text-slate-500 font-medium mb-2 md:mb-3">
            <Target className="w-4 h-4 text-slate-600" />
            <span className="uppercase tracking-widest text-xs font-bold font-mono">Why Python</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 font-poppins leading-tight tracking-tight">
            The Power of <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-800 via-slate-900 to-slate-950">Python in Modern Business</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl mx-auto">
          {pointers.map((pointer, i) => {
            const IconComponent = pointer.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-white rounded-2xl border border-slate-200/60 shadow-xl overflow-hidden p-6 md:p-8 hover:shadow-2xl transition-all group hover:-translate-y-1"
              >
                <div className="flex items-start gap-4 md:gap-6">
                  <div className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl ${pointer.iconStyle} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm shrink-0`}>
                    <IconComponent className="w-6 h-6 md:w-7 md:h-7" />
                  </div>
                  <div className="flex flex-col gap-2 md:gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-extrabold text-slate-900 text-lg md:text-xl leading-tight">
                        {pointer.title}
                      </span>
                    </div>
                    <p className="text-slate-600 leading-relaxed font-sans text-sm md:text-base">
                      {pointer.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
