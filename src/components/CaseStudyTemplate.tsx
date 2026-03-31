import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Star, Target, Lightbulb, Rocket, CheckCircle2, TrendingUp } from 'lucide-react';
import { CaseStudyData } from '../types';

interface CaseStudyTemplateProps {
  data: CaseStudyData;
}

const CloudDivider = ({ className = "fill-white", position = "bottom" }) => (
  <div className={`absolute left-0 w-full overflow-hidden leading-none z-20 pointer-events-none ${position === 'bottom' ? 'bottom-0 translate-y-[99%]' : 'top-0 -translate-y-[99%] rotate-180'}`}>
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className={`relative block w-full h-[60px] md:h-[120px] ${className}`}>
      <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
    </svg>
  </div>
);

const FloatingStar = ({ className, delay = 0 }: { className: string, delay?: number }) => (
  <motion.div
    animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
    className={`absolute ${className}`}
  >
    <Star className="fill-brand-yellow text-brand-yellow drop-shadow-[0_0_15px_rgba(255,209,102,0.6)]" />
  </motion.div>
);

export default function CaseStudyTemplate({ data }: CaseStudyTemplateProps) {
  // Split title to highlight the last phrase in cursive
  const titleWords = data.hero.title.split(' ');
  const lastPhrase = titleWords.splice(-3).join(' ');
  const restOfTitle = titleWords.join(' ');

  return (
    <div className="min-h-screen bg-brand-blue font-sans text-white overflow-x-hidden selection:bg-brand-yellow selection:text-brand-blue">
      
      {/* Hero Section (White) */}
      <section className="relative bg-white text-slate-900 pt-24 pb-32 md:pt-32 md:pb-48">
        <div className="container mx-auto px-6 relative z-10 max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-block"
              >
                <img 
                  src={data.client.logoUrl} 
                  alt={`${data.client.name} logo`} 
                  className="h-12 object-contain mix-blend-multiply"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-6xl font-bold tracking-tight leading-tight"
              >
                {restOfTitle} <br/>
                <span className="font-cursive text-brand-blue text-5xl md:text-7xl">{lastPhrase}</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg md:text-xl text-slate-600 max-w-2xl"
              >
                {data.hero.subtitle}
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <button className="bg-brand-yellow hover:bg-brand-yellow-hover text-brand-blue font-bold px-8 py-4 rounded-full shadow-[0_8px_20px_rgba(255,209,102,0.4)] transition-all hover:scale-105 hover:-translate-y-1">
                  Read the Full Story
                </button>
                <p className="text-sm text-slate-400 mt-4 italic">* Discover the magic behind the metrics.</p>
              </motion.div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex-1 relative"
            >
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-brand-yellow/20 rounded-full blur-3xl"></div>
                
                {/* Animated Chart replacing static image */}
                <div className="relative z-10 w-full aspect-square bg-slate-50 rounded-[3rem] shadow-2xl border-4 border-white rotate-3 p-6 md:p-8 flex flex-col justify-between overflow-visible">
                  {/* Header */}
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <div className="h-4 w-24 bg-slate-200 rounded-full mb-3"></div>
                      <div className="h-3 w-16 bg-slate-200 rounded-full"></div>
                    </div>
                    <div className="h-10 w-10 rounded-full bg-brand-yellow/20 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-brand-yellow" />
                    </div>
                  </div>
                  
                  {/* Chart Area */}
                  <div className="flex-1 flex items-end justify-between gap-2 md:gap-3 mt-4 relative">
                    {/* Grid lines */}
                    <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10">
                      {[1,2,3,4].map(i => <div key={i} className="w-full h-px bg-slate-900"></div>)}
                    </div>
                    
                    {[30, 45, 40, 60, 55, 80, 100].map((height, i) => (
                      <div key={i} className="w-full h-full bg-slate-100 rounded-t-md relative group flex items-end">
                        <motion.div 
                          initial={{ height: 0 }}
                          animate={{ height: `${height}%` }}
                          transition={{ duration: 1.5, delay: 0.5 + i * 0.1, type: "spring", bounce: 0.4 }}
                          className={`w-full rounded-t-md ${i === 6 ? 'bg-brand-yellow' : 'bg-brand-blue'}`}
                        ></motion.div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Floating Badge */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 1.8, type: "spring" }}
                    className="absolute top-1/3 -right-8 md:-right-12 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4 z-20"
                  >
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <div className="text-xl font-bold text-slate-900">+45%</div>
                      <div className="text-sm text-slate-500 font-medium">Revenue</div>
                    </div>
                  </motion.div>
                </div>

                <FloatingStar className="-top-8 -left-8 w-12 h-12" delay={0} />
                <FloatingStar className="bottom-12 -right-8 w-8 h-8" delay={1} />
                <FloatingStar className="-bottom-4 left-12 w-10 h-10" delay={2} />
              </div>
            </motion.div>
          </div>
        </div>
        <CloudDivider className="fill-white" position="bottom" />
      </section>

      {/* Overview & Challenge (Dark Blue) */}
      <section className="relative py-32 md:py-48 z-10">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Overview Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white text-slate-900 rounded-[2.5rem] p-10 shadow-xl relative"
            >
              <div className="absolute -top-6 -left-6 w-16 h-16 bg-brand-yellow rounded-full flex items-center justify-center shadow-lg">
                <Target className="w-8 h-8 text-brand-blue" />
              </div>
              <h3 className="text-2xl font-bold mb-6 mt-4">{data.overview.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                {data.overview.description}
              </p>
              <div className="flex flex-wrap gap-4 mt-8 pt-8 border-t border-slate-100">
                <div className="bg-slate-50 px-4 py-2 rounded-full text-sm font-medium text-slate-700">
                  {data.client.industry}
                </div>
                <div className="bg-slate-50 px-4 py-2 rounded-full text-sm font-medium text-slate-700">
                  {data.client.companySize}
                </div>
              </div>
            </motion.div>

            {/* Challenge Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white text-slate-900 rounded-[2.5rem] p-10 shadow-xl relative"
            >
              <div className="absolute -top-6 -right-6 w-16 h-16 bg-[#FF6B6B] rounded-full flex items-center justify-center shadow-lg">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-6 mt-4">{data.challenge.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                {data.challenge.description}
              </p>
              <ul className="space-y-4">
                {data.challenge.points.map((point, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <div className="mt-1 w-2 h-2 rounded-full bg-[#FF6B6B] flex-shrink-0"></div>
                    <span className="text-sm text-slate-700 leading-tight">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Solution Constellation (Dark Blue) */}
      <section className="relative py-20 pb-40">
        <div className="text-center mb-20 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{data.solution.title}</h2>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">{data.solution.description}</p>
        </div>

        <div className="container mx-auto px-6 max-w-4xl relative">
          {/* Dashed Path (Desktop) */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-px border-l-2 border-dashed border-blue-400/30 -translate-x-1/2 z-0"></div>

          <div className="space-y-16 md:space-y-32 relative z-10">
            {data.solution.features.map((feature, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className={`flex flex-col md:flex-row items-center gap-8 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Content Card */}
                  <div className={`flex-1 w-full ${isEven ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                    <div className="bg-brand-blue-light p-8 rounded-[2rem] border border-blue-500/20 shadow-2xl relative group hover:border-brand-yellow/50 transition-colors">
                      <h4 className="text-2xl font-bold mb-3 text-white group-hover:text-brand-yellow transition-colors">
                        {idx + 1}: <span className="font-cursive text-3xl">{feature.title}</span>
                      </h4>
                      <p className="text-blue-100 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>

                  {/* Center Node */}
                  <div className="hidden md:flex w-16 h-16 bg-brand-blue border-4 border-brand-yellow rounded-full items-center justify-center z-10 shadow-[0_0_20px_rgba(255,209,102,0.5)]">
                    <Sparkles className="w-6 h-6 text-brand-yellow" />
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block flex-1"></div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Results (White Section) */}
      <section className="relative bg-white text-slate-900 py-32 md:py-48 z-20">
        <CloudDivider className="fill-white" position="top" />
        
        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              The <span className="font-cursive text-brand-blue text-5xl md:text-7xl">Results</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              {data.results.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {data.results.metrics.map((metric, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, type: "spring" }}
                className="bg-slate-50 rounded-[2rem] p-8 text-center border-2 border-transparent hover:border-brand-yellow transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-brand-yellow/10 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
                <div className="w-16 h-16 mx-auto bg-white shadow-md text-brand-blue rounded-2xl flex items-center justify-center mb-6 rotate-3 group-hover:-rotate-3 transition-transform">
                  {metric.icon || <Rocket className="w-8 h-8" />}
                </div>
                <div className="text-4xl md:text-5xl font-bold text-slate-900 mb-2 tracking-tight">
                  {metric.value}
                </div>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-wider">
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <CloudDivider className="fill-brand-blue" position="bottom" />
      </section>

      {/* Testimonial & CTA (Dark Blue) */}
      <section className="relative py-32 bg-brand-blue z-10">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-brand-blue-light p-10 md:p-16 rounded-[3rem] border border-blue-500/20 shadow-2xl relative mb-32"
          >
            <FloatingStar className="-top-6 -left-6 w-12 h-12" delay={0.5} />
            <FloatingStar className="-bottom-6 -right-6 w-10 h-10" delay={1.5} />
            
            <p className="text-2xl md:text-3xl font-medium leading-relaxed mb-10 text-white">
              "{data.testimonial.quote}"
            </p>
            <div className="flex flex-col items-center justify-center gap-4">
              <img 
                src={data.testimonial.avatarUrl} 
                alt={data.testimonial.author} 
                className="w-20 h-20 rounded-full object-cover border-4 border-brand-yellow shadow-lg"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="font-bold text-lg">{data.testimonial.author}</div>
                <div className="text-blue-300 text-sm">{data.testimonial.role}</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              {data.cta.title}
            </h2>
            <p className="text-xl text-blue-200 mb-10">
              {data.cta.description}
            </p>
            <button className="bg-brand-yellow hover:bg-brand-yellow-hover text-brand-blue font-bold px-10 py-5 rounded-full text-lg shadow-[0_8px_25px_rgba(255,209,102,0.4)] transition-all hover:scale-105 hover:-translate-y-1 flex items-center gap-3 mx-auto">
              <Sparkles className="w-5 h-5" />
              {data.cta.buttonText}
            </button>
          </motion.div>

        </div>
      </section>

      {/* Footer Wave */}
      <div className="relative h-32 bg-brand-blue overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-full">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute bottom-0 w-full h-full fill-white">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
          </svg>
        </div>
      </div>

    </div>
  );
}
