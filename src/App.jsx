import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  Code, 
  Database, 
  Layout, 
  Smartphone, 
  Bot, 
  Eye, 
  Mic, 
  Globe, 
  Mail, 
  ChevronDown,
  Play,
  Watch
} from 'lucide-react';

// --- CUSTOM ICONS TO FIX THE LUCIDE-REACT ERROR ---
const GithubIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.5-1.4 6.5-7.17A5.1 5.1 0 0 0 19 5.8a5.2 5.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a11.5 11.5 0 0 0-6 0C7.1 2.3 6 2.6 6 2.6a5.2 5.2 0 0 0-.1 3.2A5.1 5.1 0 0 0 4 8.6c0 5.8 3.3 6.8 6.5 7.2A4.8 4.8 0 0 0 8 19v3"></path>
  </svg>
);

const LinkedinIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'skills', 'projects'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const bounds = element.getBoundingClientRect();
          return bounds.top <= 100 && bounds.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Helper to generate the abstract wave pattern
  const generateWavePaths = () => {
    const paths = [];
    for (let i = 0; i < 40; i++) {
      const yOffset = i * 1.2;
      const controlSpread = i * 1.5;
      
      const d = `M -10 ${80 + yOffset} C ${30 + controlSpread} ${90 - yOffset}, ${60 - controlSpread} ${10 + yOffset}, 110 ${0 - yOffset}`;
      
      paths.push(
        <path 
          key={i} 
          d={d} 
          fill="none" 
          stroke="url(#wave-gradient)" 
          strokeWidth="0.15" 
          opacity={0.8 - (i * 0.015)}
        />
      );
    }
    return paths;
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-200 font-sans selection:bg-purple-500/30">
      
      {/* Safe Style Block for Animations */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>

      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0a0a0c]/80 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div className="text-xl font-bold text-white cursor-pointer tracking-tight" onClick={() => scrollTo('home')}>
            Saravanan
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium">
            {['Home', 'About', 'Skills', 'Projects'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className={`transition-colors hover:text-purple-400 ${activeSection === item.toLowerCase() ? 'text-purple-400' : 'text-slate-400'}`}
              >
                {item}
              </button>
            ))}
          </div>
          <button onClick={() => scrollTo('projects')} className="md:hidden text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10">
            Menu
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10">
        
        {/* HERO SECTION */}
        <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden">
          
          {/* Abstract Wave Background */}
          <div className="absolute inset-0 z-0 pointer-events-none opacity-80 mix-blend-screen">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
              <defs>
                <linearGradient id="wave-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="40%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
              </defs>
              {generateWavePaths()}
            </svg>
          </div>

          <div className="max-w-6xl mx-auto w-full px-6 relative z-10 animate-fade-in-up">
            <div className="flex flex-col md:flex-row items-center justify-center md:items-center gap-10 md:gap-16">
              
              {/* Profile Image (Larger & Normal Color) */}
              <div className="w-48 h-48 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden shrink-0 border border-white/10 shadow-[0_0_50px_rgba(168,85,247,0.25)] bg-slate-800">
                <img 
                  src="https://res.cloudinary.com/dwrmgell8/image/upload/v1774841070/profile_rt8sse.jpg" 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Text & Socials */}
              <div className="flex flex-col drop-shadow-2xl items-center md:items-start text-center md:text-left">
                <div className="flex items-center gap-5 mb-6">
                  <a href="https://github.com/saravanangithubgit" target="_blank" rel="noopener noreferrer" className="text-white hover:text-purple-400 transition-colors">
                    <GithubIcon size={28} />
                  </a>
                  <a href="https://www.linkedin.com/in/saravanan-a-2003-raz/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-purple-400 transition-colors">
                    <LinkedinIcon size={28} className="bg-white text-[#0a0a0c] rounded-sm p-[2px]" />
                  </a>
                  <a href="mailto:saravanan4562003@gmail.com" className="text-white hover:text-purple-400 transition-colors">
                    <Mail size={28} />
                  </a>
                </div>
                
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white mb-4 tracking-tight leading-none">
                  Saravanan
                </h1>
                
                <h2 className="text-2xl md:text-3xl lg:text-4xl text-slate-300 font-light tracking-wide max-w-2xl">
                  Software Developer | AI & Full-Stack
                </h2>
              </div>

            </div>
          </div>
          
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-500 cursor-pointer z-20" onClick={() => scrollTo('about')}>
            <ChevronDown size={32} />
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-24 px-6 bg-[#0a0a0c]/80 border-t border-white/5 relative z-10">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
              <span className="w-8 h-1 bg-purple-500 rounded-full"></span>
              About Me
            </h2>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
                <p>
                  I am a passionate software developer with deep, hands-on experience bridging the gap between <strong className="text-white font-semibold">Artificial Intelligence</strong> and <strong className="text-white font-semibold">Full-Stack Development</strong>.
                </p>
                <p>
                  My focus is on building intelligent, impactful systems. I've developed assistive technologies like <span className="text-purple-400">eye-based communication tools</span> and <span className="text-pink-400">AI-powered speech predictors</span> for children with cerebral palsy. I also engineer automation solutions using computer vision, such as robotic agricultural assistants.
                </p>
                <p>
                  Beyond models, I build the infrastructure to support them—crafting seamless user interfaces with <strong className="text-white">React</strong> and <strong className="text-white">Flutter</strong>, and robust backends to create true end-to-end applications.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/20 backdrop-blur-sm">
                  <Brain className="text-purple-400 mb-4" size={32} />
                  <h3 className="text-xl font-bold text-white mb-2">AI & Vision</h3>
                  <p className="text-sm text-slate-400">Deep Learning, YOLO, CNNs, Model Training</p>
                </div>
                <div className="p-6 rounded-2xl bg-gradient-to-br from-pink-500/10 to-transparent border border-pink-500/20 backdrop-blur-sm mt-8">
                  <Layout className="text-pink-400 mb-4" size={32} />
                  <h3 className="text-xl font-bold text-white mb-2">Frontend</h3>
                  <p className="text-sm text-slate-400">React, Flutter, UI/UX</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-24 px-6 bg-[#0a0a0c] relative z-10">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">Technical Arsenal</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-6">
                  <Brain className="text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-6">AI / Machine Learning</h3>
                <div className="flex flex-wrap gap-2">
                  {['YOLO', 'CNN', 'OpenCV', 'PyTorch', 'Computer Vision', 'Deep Learning', 'Image Processing'].map(skill => (
                    <span key={skill} className="px-3 py-1.5 text-sm rounded-full bg-[#0a0a0c] text-slate-300 border border-white/10">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-pink-500/50 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-pink-500/20 flex items-center justify-center mb-6">
                  <Code className="text-pink-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-6">Languages & Frameworks</h3>
                <div className="flex flex-wrap gap-2">
                  {['Python', 'Dart', 'JavaScript', 'React', 'Flutter', 'C++'].map(skill => (
                    <span key={skill} className="px-3 py-1.5 text-sm rounded-full bg-[#0a0a0c] text-slate-300 border border-white/10">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-indigo-500/20 flex items-center justify-center mb-6">
                  <Database className="text-indigo-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-6">Backend & Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {['Node.js', 'Express.js', 'Firebase', 'REST APIs', 'Git', 'Linux', 'MongoDB'].map(skill => (
                    <span key={skill} className="px-3 py-1.5 text-sm rounded-full bg-[#0a0a0c] text-slate-300 border border-white/10">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-24 px-6 bg-[#0a0a0c] relative z-10 border-t border-white/5">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-slate-400 mb-16 max-w-2xl">A selection of my recent work focusing on assistive AI, robotics, and full-stack platforms. View the demos below.</p>
            
            <div className="space-y-16">
              
              {/* 1. NETRAVAAD */}
              <div className="group relative grid md:grid-cols-12 gap-8 items-center bg-white/[0.02] p-6 md:p-8 rounded-3xl border border-purple-500/20 hover:border-purple-500/50 transition-all overflow-hidden">
                <div className="absolute top-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -z-10"></div>
                
                <div className="md:col-span-5 space-y-6 order-2 md:order-1">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">
                      <Eye size={20} />
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-white">Netravaad</h3>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    An innovative eye-based communication project designed to assist users by translating their eye movements into actionable communication and text.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Computer Vision', 'Python', 'AI', 'Assistive Tech'].map(tag => (
                      <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-7 relative rounded-2xl overflow-hidden border border-white/10 bg-black aspect-video shadow-xl order-1 md:order-2">
                  <div className="absolute top-3 right-3 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full z-10 border border-white/10 pointer-events-none">
                    <Play size={14} className="text-purple-400" />
                    <span className="text-[10px] font-bold text-white tracking-widest uppercase">Demo</span>
                  </div>
                  
                  {/* Coming Soon Placeholder */}
                  <video
  className="w-full h-full object-cover"
  controls
  muted
  loop
>
  <source
    src="https://res.cloudinary.com/dwrmgell8/video/upload/v1774693762/final_t0rjnz.mp4"
    type="video/mp4"
  />
  Your browser does not support the video tag.
</video>
                </div>
              </div>


              {/* 2. KERAMBOT */}
              <div className="group relative grid md:grid-cols-12 gap-8 items-center bg-white/[0.02] p-6 md:p-8 rounded-3xl border border-pink-500/20 hover:border-pink-500/50 transition-all overflow-hidden">
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl -z-10"></div>
                
                <div className="md:col-span-7 relative rounded-2xl overflow-hidden border border-white/10 bg-black aspect-video shadow-xl">
                  <div className="absolute top-3 left-3 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full z-10 border border-white/10 pointer-events-none">
                    <Play size={14} className="text-pink-400" />
                    <span className="text-[10px] font-bold text-white tracking-widest uppercase">Demo</span>
                  </div>
                  
                  {/* Coming Soon Placeholder */}
<video
  className="w-full h-full object-cover"
  controls
  muted
  loop
>
  <source
    src="https://res.cloudinary.com/dwrmgell8/video/upload/v1774699378/karambot_qndbt2.mp4"
    type="video/mp4"
  />
</video>
                </div>

                <div className="md:col-span-5 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-pink-500/20 flex items-center justify-center text-pink-400">
                      <Bot size={20} />
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-white">Kerambot</h3>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    An AI robotic coconut cutter. I built the Human-Robot Interaction (HRI) and created the pipeline between robotic controls and the AI system. It uses an AI computer vision system to detect the coconut stem and trigger an automatic cut.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Robotics Pipeline', 'YOLO', 'OpenCV', 'HRI', 'Computer Vision'].map(tag => (
                      <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-pink-500/10 text-pink-300 border border-pink-500/20">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>


              {/* 3. NETRAVAAD MOBILE APP */}
              <div className="group relative grid md:grid-cols-12 gap-8 items-center bg-white/[0.02] p-6 md:p-8 rounded-3xl border border-indigo-500/20 hover:border-indigo-500/50 transition-all overflow-hidden">
                <div className="absolute top-0 left-1/2 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -z-10"></div>
                
                <div className="md:col-span-5 space-y-6 order-2 md:order-1">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                      <Smartphone size={20} />
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-white">Netravaad Mobile</h3>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    The companion mobile application for the Netravaad ecosystem. I built this to provide a portable, accessible interface for the eye-based communication system on the go.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Flutter', 'Dart', 'Mobile Dev', 'Assistive Tech'].map(tag => (
                      <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-7 relative rounded-2xl overflow-hidden border border-white/10 bg-black aspect-video shadow-xl order-1 md:order-2">
                  <div className="absolute top-3 right-3 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full z-10 border border-white/10 pointer-events-none">
                    <Play size={14} className="text-indigo-400" />
                    <span className="text-[10px] font-bold text-white tracking-widest uppercase">Demo</span>
                  </div>
                  
                  {/* Coming Soon Placeholder */}
<video
  className="w-full h-full object-contain bg-black"
  controls
  muted
  loop
>
  <source
    src="https://res.cloudinary.com/dwrmgell8/video/upload/v1774701814/output_50mb_pxyt0d.mp4"
    type="video/mp4"
  />
</video>
                </div>
              </div>

              {/* 4. SMART WATCH HEALTH MONITOR */}
              <div className="group relative grid md:grid-cols-12 gap-8 items-center bg-white/[0.02] p-6 md:p-8 rounded-3xl border border-teal-500/20 hover:border-teal-500/50 transition-all overflow-hidden">
                <div className="absolute bottom-0 right-1/2 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl -z-10"></div>
                
                <div className="md:col-span-7 relative rounded-2xl overflow-hidden border border-white/10 bg-black aspect-video shadow-xl">
                  <div className="absolute top-3 left-3 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full z-10 border border-white/10 pointer-events-none">
                    <Play size={14} className="text-teal-400" />
                    <span className="text-[10px] font-bold text-white tracking-widest uppercase">Demo</span>
                  </div>
                  
                  {/* Coming Soon Placeholder */}
<video
  className="w-full h-full object-contain bg-black"
  controls
  muted
  loop
>
  <source
    src="https://res.cloudinary.com/dwrmgell8/video/upload/v1774701003/Video.Guru_20260328_164357607_c5khfo.mp4"
    type="video/mp4"
  />
</video>
                </div>

                <div className="md:col-span-5 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-teal-500/20 flex items-center justify-center text-teal-400">
                      <Watch size={20} />
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-white">Smart Watch Health Monitor</h3>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    A comprehensive smartwatch application developed to monitor user health metrics and track vitals in real-time. Designed with a focus on low-latency data processing and a highly accessible wearable UI.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Wearable OS', 'Health Tech', 'Real-time Data', 'Mobile Dev'].map(tag => (
                      <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/20">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 5. Other Projects (Grid Layout) */}
              <div className="grid md:grid-cols-2 gap-6">
                
                <div className="group bg-white/[0.02] p-8 rounded-3xl border border-white/10 hover:border-purple-500/30 transition-all flex flex-col h-full">
                  <div className="mb-6 flex justify-between items-start">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400">
                      <Mic size={24} />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">CP Voice Predictor</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                    An AI communication device that predicts the voice and speech of children with Cerebral Palsy. Built and trained custom AI models to understand specific speech patterns.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {['Deep Learning', 'PyTorch', 'Model Training'].map(tag => (
                      <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-black/50 text-slate-300 border border-white/5">{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="group bg-white/[0.02] p-8 rounded-3xl border border-white/10 hover:border-blue-500/30 transition-all flex flex-col h-full">
                  <div className="mb-6 flex justify-between items-start">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                      <Globe size={24} />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Corporate Websites</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                    Developed and deployed 2 fully responsive websites for a corporate company using modern web frameworks to handle their digital presence.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {['React', 'Web Dev', 'Full-Stack'].map(tag => (
                      <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-black/50 text-slate-300 border border-white/5">{tag}</span>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0a0a0c] py-12 px-6 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start">
            <div className="text-xl font-bold text-white">
              Saravanan
            </div>
            <p className="text-slate-400 text-sm mt-2 text-center md:text-left">
              13/149a Edakudi Street, Valluvar Junction,
            </p>
            <p className="text-slate-500 text-sm mt-1">
               ThiruvithamCode 629174
            </p>
          </div>
          <div className="flex gap-4">
            <a href="https://github.com/saravanangithubgit" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors"><GithubIcon size={20} /></a>
            <a href="https://www.linkedin.com/in/saravanan-a-2003-raz/" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors"><LinkedinIcon size={20} /></a>
            <a href="mailto:saravanan4562003@gmail.com" className="text-slate-500 hover:text-white transition-colors"><Mail size={20} /></a>
          </div>
        </div>
      </footer>

    </div>
  );
}