import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { 
  Menu, X, ArrowRight, Play, Globe, 
  Palette, Layers, Sparkles, 
  ChevronRight, Quote
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [counter, setCounter] = useState(0);

  const cursorRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const curtainLeftRef = useRef<HTMLDivElement>(null);
  const curtainRightRef = useRef<HTMLDivElement>(null);
  const loaderContainerRef = useRef<HTMLDivElement>(null);

  // Loading Counter and Curtain Reveal Animation
  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const interval = setInterval(() => {
      setCounter((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 25);

    const timer = setTimeout(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setLoading(false);
          document.body.style.overflow = 'auto';
        }
      });

      tl.to(".loader-content", {
        opacity: 0,
        scale: 0.95,
        duration: 0.4,
        ease: "power2.out"
      })
      .to(curtainLeftRef.current, {
        x: "-100%",
        duration: 1.2,
        ease: "power4.inOut"
      }, 0.2)
      .to(curtainRightRef.current, {
        x: "100%",
        duration: 1.2,
        ease: "power4.inOut"
      }, 0.2)
      .to(loaderContainerRef.current, {
        display: "none"
      });
    }, 2200);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
      document.body.style.overflow = 'auto';
    };
  }, []);

  // Navbar Glassmorphism Scroll Handler
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Custom Cursor Tracker with GSAP
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.15,
        ease: "power2.out"
      });
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  // GSAP Initializations & Scroll Animations after loading completes
  useEffect(() => {
    if (loading) return;

    const ctx = gsap.context(() => {
      gsap.from(".header-element", {
        y: -30,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out"
      });

      gsap.from(".hero-element", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.2
      });

      gsap.to(".blob-anim", {
        x: "random(-40, 40)",
        y: "random(-40, 40)",
        scale: "random(0.9, 1.1)",
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });

    return () => ctx.revert();
  }, [loading]);

  return (
    <div className="relative min-h-screen bg-[#050508] text-white selection:bg-purple-500 selection:text-white">
      
      {/* CINEMATIC CURTAIN LOADER */}
      <div 
        ref={loaderContainerRef} 
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#030305] overflow-hidden pointer-events-none"
      >
        {/* Left Curtain Panel */}
        <div 
          ref={curtainLeftRef} 
          className="absolute inset-y-0 left-0 w-1/2 bg-[#0a0a0f] border-r border-white/10 z-10 flex items-center justify-end"
        >
          <div className="absolute right-[-1px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-purple-500 to-transparent opacity-50" />
        </div>

        {/* Right Curtain Panel */}
        <div 
          ref={curtainRightRef} 
          className="absolute inset-y-0 right-0 w-1/2 bg-[#0a0a0f] border-l border-white/10 z-10 flex items-center justify-start"
        >
          <div className="absolute left-[-1px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-indigo-500 to-transparent opacity-50" />
        </div>

        {/* Loader Content (SVG + Counter) */}
        <div className="loader-content relative z-20 flex flex-col items-center gap-6">
          <div className="relative w-24 h-24 flex items-center justify-center">
            {/* Spinning Glowing SVG Ring */}
            <svg className="absolute inset-0 w-full h-full animate-spin" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
              <circle cx="50" cy="50" r="40" stroke="url(#gradient)" strokeWidth="6" strokeDasharray="180" strokeLinecap="round" />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
              </defs>
            </svg>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center font-bold text-lg shadow-lg shadow-purple-500/30 animate-pulse">
              N
            </div>
          </div>

          <div className="flex flex-col items-center">
            <span className="text-3xl font-black tracking-widest bg-gradient-to-r from-white via-zinc-300 to-purple-400 bg-clip-text text-transparent">
              {counter}%
            </span>
            <span className="text-xs tracking-[0.3em] uppercase text-zinc-500 mt-2 font-semibold">
              Loading Experience
            </span>
          </div>
        </div>
      </div>

      {/* Custom Cursor */}
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-8 h-8 rounded-full bg-purple-500/20 border border-purple-400/50 pointer-events-none -translate-x-1/2 -translate-y-1/2 z-40 backdrop-blur-xs hidden md:block"
      />

      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-900/15 rounded-full blur-[140px] pointer-events-none blob-anim" />
      <div className="absolute top-[40%] right-10 w-[400px] h-[400px] bg-indigo-900/10 rounded-full blur-[120px] pointer-events-none blob-anim" />

      {/* ULTRA-BEAUTIFUL GLOWING HEADER / NAVBAR */}
      <header className={`fixed top-0 left-0 right-0 z-30 transition-all duration-500 ${
        scrolled 
          ? 'bg-[#050508]/60 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] py-3' 
          : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Logo Text Only */}
          <div className="header-element flex items-center gap-3 cursor-pointer group">
            <span className="font-extrabold text-xl tracking-widest bg-gradient-to-r from-white via-zinc-200 to-purple-400 bg-clip-text text-transparent">
              NEXORA
            </span>
          </div>

          {/* Floating Glass Nav Menu */}
          <nav className="header-element hidden md:flex items-center gap-1 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md shadow-lg shadow-black/20">
            {['Home', 'About', 'Services', 'Projects', 'Process', 'Blog'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="px-4 py-1.5 text-sm text-zinc-400 hover:text-white rounded-full hover:bg-white/5 transition-all duration-300 relative group"
              >
                {item}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-purple-500 to-indigo-500 group-hover:w-3/4 transition-all duration-300 rounded-full" />
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="header-element hidden md:flex items-center gap-4">
            <a 
              href="#contact" 
              className="relative group px-6 py-2.5 rounded-full bg-gradient-to-r from-purple-600/20 to-indigo-600/20 hover:from-purple-600 hover:to-indigo-600 border border-purple-500/30 hover:border-transparent text-sm font-semibold transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(139,92,246,0.15)] hover:shadow-[0_0_25px_rgba(139,92,246,0.4)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                Let's Talk <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl bg-white/5 border border-white/10 text-zinc-300 hover:text-white backdrop-blur-md transition-colors"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* MOBILE MENU OVERLAY */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-20 bg-[#050508]/95 backdrop-blur-2xl flex flex-col justify-center px-8 md:hidden animate-in fade-in duration-300">
          <div className="flex flex-col gap-6 text-2xl font-semibold">
            {['Home', 'About', 'Services', 'Projects', 'Process', 'Blog', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-zinc-300 hover:text-purple-400 transition-colors flex items-center justify-between group"
              >
                <span>{item}</span>
                <ChevronRight size={20} className="text-purple-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* HERO SECTION */}
      <section id="home" ref={heroRef} className="relative pt-36 pb-20 md:pt-48 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="flex flex-col items-start gap-6">
            <div className="hero-element inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-medium tracking-wide">
              <Sparkles size={14} className="animate-spin" /> CREATIVE STUDIO
            </div>
            
            <h1 className="hero-element text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
              We design digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-purple-600">experiences</span> that feel <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500">alive.</span>
            </h1>

            <p className="hero-element text-zinc-400 text-base sm:text-lg max-w-xl leading-relaxed">
              A creative studio crafting immersive websites, brand identities, and digital products that leave a lasting impression.
            </p>

            <div className="hero-element flex flex-wrap items-center gap-4 pt-2">
              <a 
                href="#projects" 
                className="group px-7 py-4 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 font-semibold text-sm flex items-center gap-3 shadow-lg shadow-purple-600/30 transition-all hover:scale-105 active:scale-95"
              >
                See Our Work <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#about" 
                className="px-7 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 font-semibold text-sm transition-all hover:scale-105 active:scale-95"
              >
                About Us
              </a>
            </div>

            {/* Trusted By */}
            <div className="hero-element pt-12 border-t border-white/10 w-full mt-4">
              <p className="text-xs uppercase tracking-widest text-zinc-500 mb-6 font-semibold">Trusted by innovative companies</p>
              <div className="flex flex-wrap items-center gap-8 text-zinc-400 text-sm font-semibold">
                <span className="flex items-center gap-2 hover:text-white transition-colors"><Globe size={16} /> flowbase</span>
                <span className="flex items-center gap-2 hover:text-white transition-colors"><Globe size={16} /> cloudix</span>
                <span className="flex items-center gap-2 hover:text-white transition-colors"><Globe size={16} /> luminous</span>
                <span className="flex items-center gap-2 hover:text-white transition-colors"><Globe size={16} /> spherule</span>
                <span className="flex items-center gap-2 hover:text-white transition-colors"><Globe size={16} /> vertisan</span>
              </div>
            </div>
          </div>

          {/* Hero Sleek Atomic System Animation (Shifted Upwards within the Frame) */}
          <div className="hero-element relative flex items-center justify-center -translate-y-8 md:-translate-y-12">
            <div className="absolute w-[320px] h-[320px] sm:w-[450px] sm:h-[450px] bg-gradient-to-tr from-purple-600/30 to-indigo-600/30 rounded-full blur-3xl animate-pulse" />
            <div className="relative w-full aspect-square max-w-[460px] flex items-center justify-center">
              
              {/* Central Nucleus Core */}
              <div className="absolute z-20 w-20 h-20 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-500 to-pink-500 shadow-[0_0_40px_rgba(168,85,247,0.7)] flex items-center justify-center animate-pulse">
                <div className="w-8 h-8 rounded-full bg-white/40 backdrop-blur-sm animate-ping absolute" />
                <span className="font-black text-white text-lg tracking-widest relative z-10">⚛</span>
              </div>

              {/* Orbit 1 */}
              <div className="absolute inset-6 rounded-full border border-purple-500/30 animate-[spin_8s_linear_infinite] pointer-events-none">
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-purple-400 shadow-[0_0_12px_#c084fc]" />
              </div>

              {/* Orbit 2 */}
              <div className="absolute inset-12 rounded-full border border-indigo-500/30 animate-[spin_12s_linear_infinite_reverse] pointer-events-none">
                <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-4 h-4 rounded-full bg-indigo-400 shadow-[0_0_12px_#818cf8]" />
              </div>

              {/* Orbit 3 */}
              <div className="absolute inset-2 rounded-full border border-pink-500/20 rotate-45 animate-[spin_15s_linear_infinite] pointer-events-none">
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-pink-400 shadow-[0_0_12px_#f472b6]" />
              </div>

              {/* Ambient Glowing SVG Overlay */}
              <svg className="absolute inset-0 w-full h-full opacity-60 animate-[spin_30s_linear_infinite]" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="atomGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c084fc" />
                    <stop offset="50%" stopColor="#818cf8" />
                    <stop offset="100%" stopColor="#f472b6" />
                  </linearGradient>
                </defs>
                <circle cx="250" cy="250" r="190" stroke="url(#atomGrad)" strokeWidth="1.5" strokeDasharray="8 8" opacity="0.4" />
                <circle cx="250" cy="250" r="140" stroke="url(#atomGrad)" strokeWidth="2" opacity="0.6" />
              </svg>

            </div>
          </div>

        </div>
      </section>

      {/* WHO WE ARE SECTION */}
      <section id="about" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs font-bold tracking-widest text-purple-400 uppercase">Who We Are</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-3 mb-6">
              We turn ideas into impactful <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">digital solutions.</span>
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg leading-relaxed mb-8">
              Nexora is a digital agency focused on crafting meaningful experiences through design, animation, and technology.
            </p>
            <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-purple-400 hover:text-purple-300 transition-colors">
              Explore More <ArrowRight size={16} />
            </a>
          </div>

          <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#0a0a0f] group">
            <div className="aspect-video relative overflow-hidden flex items-center justify-center bg-gradient-to-br from-purple-900/40 to-indigo-950/40">
              <div className="w-16 h-16 rounded-full bg-purple-600/90 flex items-center justify-center text-white shadow-lg shadow-purple-500/50 group-hover:scale-110 transition-transform cursor-pointer">
                <Play size={24} className="fill-white ml-1" />
              </div>
              <div className="absolute bottom-6 right-6 px-4 py-2 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-sm font-bold">
                8+ <span className="text-zinc-400 font-normal text-xs block">Years of Experience</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          {[
            { value: '98%', label: 'Client Satisfaction' },
            { value: '150K+', label: 'Users Impacted' },
            { value: '3.2M+', label: 'Lines of Code' },
            { value: '99.9%', label: 'Uptime Delivered' }
          ].map((stat, idx) => (
            <div key={idx} className="p-8 rounded-2xl bg-[#0a0a0f] border border-white/5 hover:border-purple-500/35 transition-all group">
              <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400 group-hover:from-purple-400 group-hover:to-indigo-400 transition-colors">
                {stat.value}
              </div>
              <div className="text-zinc-400 text-sm mt-2 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT WE DO / SERVICES */}
      <section id="services" className="py-24 px-6 border-t border-white/5 bg-[#0a0a0f]/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-purple-400 uppercase">What We Do</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-3">
              Services that create <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">real value.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <MonitorIcon />, title: "Web Design", desc: "Beautiful, modern websites that are responsive and user-focused." },
              { icon: <Palette size={22} className="text-purple-400" />, title: "Brand Identity", desc: "Unique branding that defines your story and makes you stand out." },
              { icon: <Layers size={22} className="text-purple-400" />, title: "UI/UX Design", desc: "Intuitive interfaces designed to deliver seamless experiences." },
              { icon: <Sparkles size={22} className="text-purple-400" />, title: "Motion Design", desc: "Engaging animations that bring your ideas to life with movement." }
            ].map((service, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-[#0a0a0f] border border-white/5 hover:border-purple-500/40 transition-all group hover:-translate-y-1">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">{service.desc}</p>
                <div className="inline-flex items-center gap-1 text-sm font-semibold text-purple-400 group-hover:text-purple-300">
                  Learn more <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR WORK / PROJECTS */}
      <section id="projects" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs font-bold tracking-widest text-purple-400 uppercase">Our Work</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-3">
                A glimpse of our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">creations.</span>
              </h2>
            </div>
            <a href="#projects" className="mt-4 md:mt-0 inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all">
              View All Projects <ArrowRight size={16} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Aurora Store", category: "eCommerce Website", gradient: "from-purple-900/60 to-indigo-900/60" },
              { title: "Orbit App", category: "SaaS Dashboard", gradient: "from-blue-900/60 to-purple-900/60" },
              { title: "Pixa Studio", category: "Creative Portfolio", gradient: "from-indigo-900/60 to-pink-900/60" }
            ].map((project, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className={`aspect-[4/3] rounded-3xl bg-gradient-to-br ${project.gradient} border border-white/10 overflow-hidden relative mb-4 flex items-center justify-center p-6 transition-transform duration-500 group-hover:scale-[1.02]`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                  <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-300">
                    <ArrowRight size={20} />
                  </div>
                </div>
                <h3 className="text-xl font-bold">{project.title}</h3>
                <p className="text-zinc-400 text-sm">{project.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL SECTION */}
      <section className="py-24 px-6 border-t border-white/5 bg-[#0a0a0f]/30">
        <div className="max-w-4xl mx-auto text-center">
          <Quote size={48} className="mx-auto text-purple-500/40 mb-6" />
          <p className="text-2xl sm:text-4xl font-bold tracking-tight leading-relaxed mb-8">
            "Nexora transformed our vision into a stunning digital experience. Their attention to detail and creativity is unmatched."
          </p>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 border border-purple-500/30 overflow-hidden flex items-center justify-center font-bold">
              DM
            </div>
            <div className="text-left">
              <h4 className="font-bold text-sm">Daniel Matthews</h4>
              <p className="text-zinc-400 text-xs">CEO of Flowbase</p>
            </div>
          </div>
        </div>
      </section>

      {/* LET'S WORK TOGETHER / CONTACT */}
      <section id="contact" className="py-24 px-6 border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6">
            Ready to bring your next <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">idea to life?</span>
          </h2>
          <p className="text-zinc-400 text-lg mb-10 max-w-xl mx-auto">
            Let's collaborate on your next big project and build something extraordinary together.
          </p>
          <a 
            href="mailto:hello@nexora.studio" 
            className="inline-flex items-center gap-3 px-9 py-5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 font-bold text-base shadow-xl shadow-purple-600/30 transition-all hover:scale-105 active:scale-95"
          >
            Let's Work Together <ArrowRight size={20} />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-16 px-6 bg-[#030305]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12 mb-12">
          
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-extrabold text-lg tracking-wider">NEXORA</span>
            </div>
            <p className="text-zinc-400 text-sm max-w-sm mb-6 leading-relaxed">
              A digital agency crafting immersive experiences through design, technology, and storytelling.
            </p>
            <div className="flex items-center gap-4 text-zinc-400">
              {/* Twitter SVG */}
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:text-white hover:border-purple-500 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              {/* Dribbble SVG */}
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:text-white hover:border-purple-500 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94"/><path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32"/><path d="M8.56 2.75c4.37 6 6 9.42 8 17.72"/></svg>
              </a>
              {/* LinkedIn SVG */}
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:text-white hover:border-purple-500 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              {/* Instagram SVG */}
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:text-white hover:border-purple-500 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-white">Company</h4>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#blog" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-white">Services</h4>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li><a href="#services" className="hover:text-white transition-colors">Web Design</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Brand Identity</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">UI/UX Design</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Motion Design</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-white">Newsletter</h4>
            <p className="text-zinc-400 text-sm mb-4">Stay updated with our latest projects and insights.</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 w-full"
              />
              <button type="submit" className="px-4 py-2.5 bg-purple-600 hover:bg-purple-500 rounded-xl font-semibold transition-colors">
                <ArrowRight size={16} />
              </button>
            </form>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500">
          <p>© 2026 Nexora Studio. All rights reserved.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-zinc-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function MonitorIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400">
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <line x1="8" x2="16" y1="21" y2="21" />
      <line x1="12" x2="12" y1="17" y2="21" />
    </svg>
  );
}