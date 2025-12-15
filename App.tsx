import React from 'react';
import { Background } from './components/Background';
import { SectionTitle, BentoCard, StatCard } from './components/UI';
import { Navbar } from './components/Navbar';
import { FadeInUp, Marquee, StaggeredText } from './components/Motion';
import { ArrowRight, Terminal, Cpu, Database, Brain, Globe, BarChart3, ShieldCheck, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const App: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen font-sans bg-[#050505] text-slate-300 selection:bg-slate-700/30 selection:text-slate-100 pb-32 overflow-x-hidden">
      <Background />
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* --- 1. HERO: Elegant Monochromatic Center --- */}
        <section id="hero" className="min-h-screen flex flex-col justify-center items-center relative pt-20 overflow-hidden">
          
          {/* Subtle Backglow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/[0.03] blur-[120px] rounded-full pointer-events-none z-0" />
          
          <div className="relative z-20 text-center max-w-4xl mx-auto">
              
              <div className="mb-8 mt-12">
                 <StaggeredText 
                   text="Nandini Goyal." 
                   className="text-6xl md:text-8xl lg:text-9xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-600 tracking-tighter leading-[1.1] pb-2"
                   staggerValue={0.08}
                   delay={0.2}
                 />
              </div>

              <FadeInUp delay={1.2}>
                <h2 className="text-2xl md:text-3xl text-slate-200 font-light mb-6">
                  I design systems that think with data.
                </h2>
                <p className="text-lg md:text-xl font-light text-slate-400 max-w-2xl mx-auto leading-relaxed mb-12">
                  Founder & Data Scientist bridging the gap between <span className="text-white font-medium">biological signals</span> and <span className="text-white font-medium">machine intelligence</span>.
                </p>
              </FadeInUp>

              <FadeInUp delay={1.4}>
                <div className="flex flex-wrap justify-center gap-4">
                  <a 
                    href="#experience" 
                    onClick={(e) => handleScroll(e, 'experience')}
                    className="px-8 py-3 bg-white text-black font-medium rounded-full hover:bg-slate-200 transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    View Experience <ArrowRight size={16} />
                  </a>
                  <a 
                    href="#contact" 
                    onClick={(e) => handleScroll(e, 'contact')}
                    className="px-8 py-3 bg-white/5 border border-white/10 text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Contact Signal
                  </a>
                </div>
              </FadeInUp>
          </div>

          {/* Bottom Ticker */}
          <div className="absolute bottom-10 left-0 right-0 border-y border-white/5 bg-[#050505]/50 backdrop-blur-sm z-20">
            <Marquee speed={30}>
               {["Cognitive AI", "System Architecture", "Founder Mindset", "MRI Analysis", "Predictive Modeling", "Scalable Pipelines", "Data Storytelling"].map((item, i) => (
                 <div key={i} className="flex items-center gap-4 px-8 text-xs font-mono text-slate-500 uppercase tracking-widest">
                   <span className="w-1.5 h-1.5 bg-slate-700 rounded-full" />
                   {item}
                 </div>
               ))}
            </Marquee>
          </div>
        </section>

        {/* --- 2. WORK EXPERIENCE --- */}
        <section id="experience" className="py-32 scroll-mt-20">
          <SectionTitle subtitle="Professional Roles">01 / Work Experience</SectionTitle>
          
          <div className="grid grid-cols-1 gap-6">
            
            {/* Cerebramha - Full Width Feature */}
            <BentoCard 
              className="bg-gradient-to-b from-[#0A0A0A] to-[#0F0F0F] border-l-4 border-l-cyan-500/50" 
              title="Cerebramha" 
              subtitle="Founder | Data Scientist (Dec 2024 – Present)"
              tags={["Founder", "MRI Analysis", "Python", "Healthcare AI"]}
              link="https://cerebramha.com"
            >
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1 space-y-6">
                  <div className="text-xl text-white font-display mb-2">AI-Powered Cognitive Health Analysis Platform</div>
                  <p className="text-base text-slate-300 leading-relaxed">
                    Co-founded a healthcare AI startup (Pvt Ltd, pre-seed) focused on building a cognitive health analytics platform using ML and medical imaging, collaborating with healthcare advisors for investor demonstrations.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <div className="min-w-1 w-1 h-full bg-cyan-900/50 rounded-full" />
                      <div>
                        <h4 className="text-white text-sm font-medium mb-1">Innovation & Development</h4>
                        <p className="text-slate-400 text-sm">Developed prototype ML models and analytical deliverables by analyzing MRI features and clinical data to identify cognitive decline patterns.</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="min-w-1 w-1 h-full bg-cyan-900/50 rounded-full" />
                      <div>
                         <h4 className="text-white text-sm font-medium mb-1">National Recognition</h4>
                         <p className="text-slate-400 text-sm">Selected for Campus Fund’s competitive national program and recognized among top student-led startups nationwide based on problem-solution fit and execution approach.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="md:w-1/3 flex flex-col gap-4">
                   <div className="p-4 rounded-lg bg-white/5 border border-white/5 h-full">
                      <ShieldCheck className="text-emerald-400 mb-2" size={20} />
                      <div className="text-lg font-display text-white">Top Student Startup</div>
                      <div className="text-xs text-slate-500 mt-1">Campus Fund National Program</div>
                   </div>
                   <div className="p-4 rounded-lg bg-white/5 border border-white/5 h-full">
                      <Brain className="text-violet-400 mb-2" size={20} />
                      <div className="text-lg font-display text-white">Prototype</div>
                      <div className="text-xs text-slate-500 mt-1">ML Models for Degeneration</div>
                   </div>
                </div>
              </div>
            </BentoCard>
          </div>
        </section>

        {/* --- 3. PROJECTS --- */}
        <section id="projects" className="py-32 scroll-mt-20 border-t border-white/5">
          <SectionTitle subtitle="Technical Shipments">02 / Projects</SectionTitle>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(320px,auto)]">
            
            {/* Project 1: Competitor Analytics */}
            <BentoCard 
              className="md:col-span-1"
              title="Competitor Analytics" 
              subtitle="Python • OpenAI • Beautiful Soup"
              tags={["Data Pipeline", "Automation", "SerpAPI"]}
              link="https://github.com/nandini-goyal1999/Competitor_project_analysis"
            >
               <p className="mb-4 text-slate-400">
                 Collected and cleaned ad data from 6 competitors using a Python pipeline. Classified promotional offers with rule-based logic to automate market benchmarking.
               </p>
               <div className="mt-auto">
                 <div className="flex items-end gap-2 text-white font-mono">
                   <span className="text-3xl font-bold text-cyan-400">92%</span>
                   <span className="mb-1 text-xs text-slate-500">Tagging Accuracy</span>
                 </div>
                 <div className="h-1 w-full bg-white/10 mt-2 rounded-full overflow-hidden">
                   <motion.div initial={{ width: 0 }} whileInView={{ width: '92%' }} transition={{ duration: 1, delay: 0.5 }} className="h-full bg-cyan-500" />
                 </div>
               </div>
            </BentoCard>

            {/* Project 2: Dubai Real Estate */}
            <BentoCard 
              className="md:col-span-1"
              title="Dubai Real Estate" 
              subtitle="Tableau • Python • Pandas"
              tags={["Market Analysis", "Kaggle", "Visualization"]}
              link="https://github.com/nandini-goyal1999/Dubai_realEstate/tree/main"
            >
               <p className="mb-4 text-slate-400">
                 Analyzed 50K+ property records to identify high-value zones. Built interactive Tableau dashboard revealing strategic investment insights.
               </p>
               <div className="mt-auto">
                 <div className="flex items-end gap-2 text-white font-mono">
                   <span className="text-3xl font-bold text-violet-400">+22%</span>
                   <span className="mb-1 text-xs text-slate-500">Premium Identified</span>
                 </div>
                 <div className="h-1 w-full bg-white/10 mt-2 rounded-full overflow-hidden">
                   <motion.div initial={{ width: 0 }} whileInView={{ width: '65%' }} transition={{ duration: 1, delay: 0.6 }} className="h-full bg-violet-500" />
                 </div>
               </div>
            </BentoCard>

            {/* Project 3: Stock Prediction */}
            <BentoCard 
              className="md:col-span-1"
              title="Stock Prediction & Scale" 
              subtitle="Polars • Parquet • ML Forecasting"
              tags={["Benchmarking", "Scalability", "Python"]}
              link="https://github.com/nandini-goyal1999/Stock_PRICE_prediction_Nandinigoyal"
            >
               <p className="mb-4 text-slate-400">
                 Designed a platform evaluating data performance across 1x–100x scales. Analyzed storage choices to guide scalable workflow decisions.
               </p>
               <div className="mt-auto">
                 <div className="flex items-end gap-2 text-white font-mono">
                   <span className="text-3xl font-bold text-emerald-400">4x</span>
                   <span className="mb-1 text-xs text-slate-500">Faster I/O</span>
                 </div>
                 <div className="h-1 w-full bg-white/10 mt-2 rounded-full overflow-hidden">
                   <motion.div initial={{ width: 0 }} whileInView={{ width: '80%' }} transition={{ duration: 1, delay: 0.7 }} className="h-full bg-emerald-500" />
                 </div>
               </div>
            </BentoCard>

          </div>
        </section>

        {/* --- 4. ARCHITECTURE (Skills) --- */}
        <section id="skills" className="py-32 border-t border-white/5">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              
              {/* Left: Philosophy */}
              <div>
                <SectionTitle subtitle="The Tech Stack">03 / Architecture</SectionTitle>
                <p className="text-slate-400 leading-relaxed mb-8">
                  My technical philosophy revolves around building robust, scalable systems that can handle the messiness of real-world data while delivering precise, actionable intelligence.
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                   <StatCard label="Years Coding" value="5+" delay={0.2} />
                   <StatCard label="ML Models" value="15+" delay={0.4} />
                </div>
              </div>

              {/* Right: Skills List */}
              <div className="space-y-8">
                 <FadeInUp>
                   <div className="p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:border-slate-500/20 transition-colors">
                      <div className="flex items-center gap-3 mb-4">
                        <Brain className="text-slate-300" size={20} />
                        <h3 className="text-white font-medium">Applied AI & ML</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {["Python", "Scikit-learn", "XGBoost", "PyTorch", "LLM Integration", "Applied Deep Learning", "Model Evaluation"].map(s => (
                          <span key={s} className="px-2 py-1 text-xs text-slate-400 bg-black/50 rounded border border-white/5">{s}</span>
                        ))}
                      </div>
                   </div>
                 </FadeInUp>
                 
                 <FadeInUp delay={0.2}>
                   <div className="p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:border-slate-500/20 transition-colors">
                      <div className="flex items-center gap-3 mb-4">
                        <Database className="text-slate-300" size={20} />
                        <h3 className="text-white font-medium">Data & Cloud</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {["SQL", "MySQL", "MongoDB", "AWS (Basic)", "GCP (Basic)", "Supabase", "Vercel", "FastAPI", "Data Pipelines"].map(s => (
                          <span key={s} className="px-2 py-1 text-xs text-slate-400 bg-black/50 rounded border border-white/5">{s}</span>
                        ))}
                      </div>
                   </div>
                 </FadeInUp>

                 <FadeInUp delay={0.4}>
                   <div className="p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:border-slate-500/20 transition-colors">
                      <div className="flex items-center gap-3 mb-4">
                        <BarChart3 className="text-slate-300" size={20} />
                        <h3 className="text-white font-medium">Visualization & BI</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {["Tableau", "Power BI", "Excel (Pivot, VBA)", "KPI Analysis", "Forecasting", "Data Storytelling"].map(s => (
                          <span key={s} className="px-2 py-1 text-xs text-slate-400 bg-black/50 rounded border border-white/5">{s}</span>
                        ))}
                      </div>
                   </div>
                 </FadeInUp>
              </div>
           </div>
        </section>

        {/* --- 5. TRAJECTORY (Education) --- */}
        <section id="education" className="py-32 scroll-mt-20 border-t border-white/5">
           <SectionTitle subtitle="Academic Foundation">04 / Trajectory</SectionTitle>
           
           <div className="relative border-l border-white/10 ml-3 space-y-12">
              
              <FadeInUp>
                <div className="relative pl-8">
                  <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-slate-500 shadow-[0_0_10px_rgba(100,116,139,0.5)]" />
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                    <h3 className="text-xl text-white font-display">Post-Baccalaureate in Data Analytics</h3>
                    <span className="font-mono text-xs text-slate-500">May 2023 - 2025</span>
                  </div>
                  <div className="text-slate-300 text-sm mb-2">Douglas College • New Westminster, BC</div>
                  <p className="text-sm text-slate-400">Specialized in advanced statistical methods and predictive modeling.</p>
                </div>
              </FadeInUp>

              <FadeInUp delay={0.2}>
                <div className="relative pl-8">
                  <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-slate-600 shadow-[0_0_10px_rgba(71,85,105,0.5)]" />
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                    <h3 className="text-xl text-white font-display">Bachelor of Computer Application (BCA)</h3>
                    <span className="font-mono text-xs text-slate-500">July 2018 - June 2021</span>
                  </div>
                  <div className="text-slate-300 text-sm mb-2">Guru Gobind Singh Indraprastha University • India</div>
                  <p className="text-sm text-slate-400">Core software engineering principles, database management, and system design.</p>
                </div>
              </FadeInUp>

           </div>
        </section>

        {/* --- 6. SIGNAL (Contact) --- */}
        <footer id="contact" className="py-32 border-t border-white/5">
          <div className="rounded-3xl bg-gradient-to-b from-[#0A0A0A] to-[#050505] border border-white/5 p-8 md:p-16 text-center">
             <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                <StaggeredText text="Ready to Collaborate?" staggerValue={0.05} />
             </h2>
             <p className="text-slate-400 max-w-xl mx-auto mb-10 text-lg">
               I am currently open to opportunities where I can apply my expertise in AI, Data Science, and Cognitive Health technologies.
             </p>
             
             <div className="flex flex-wrap justify-center gap-6">
                <a 
                  href="mailto:nandini27goyal@gmail.com"
                  className="px-8 py-4 rounded-full bg-white text-black font-medium hover:bg-slate-200 transition-colors flex items-center gap-2"
                >
                  <Mail size={18} /> Send Email
                </a>
                <a 
                  href="https://linkedin.com/in/nandini-goyal-32511217b"
                  target="_blank"
                  rel="noreferrer"
                  className="px-8 py-4 rounded-full bg-[#0077B5]/10 text-[#0077B5] border border-[#0077B5]/20 hover:bg-[#0077B5]/20 transition-colors flex items-center gap-2"
                >
                  <Linkedin size={18} /> LinkedIn
                </a>
                <a 
                  href="https://github.com/nandini-goyal1999"
                  target="_blank"
                  rel="noreferrer"
                  className="px-8 py-4 rounded-full bg-white/5 text-white border border-white/10 hover:bg-white/10 transition-colors flex items-center gap-2"
                >
                  <Github size={18} /> GitHub
                </a>
             </div>
          </div>
          
          <div className="mt-16 flex justify-between items-center text-[10px] font-mono text-slate-600 uppercase tracking-widest">
            <span>© 2025 Nandini Goyal</span>
            <span>System Status: Optimal</span>
          </div>
        </footer>

      </div>
    </div>
  );
};

export default App;