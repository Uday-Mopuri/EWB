import React, { useState, useEffect, useRef } from 'react';
import { 
  Leaf, 
  Globe, 
  Users, 
  Cpu, 
  Zap, 
  Trash2, 
  Car, 
  ChevronRight, 
  Github, 
  Linkedin, 
  Mail, 
  Menu, 
  X,
  ArrowRight,
  ExternalLink,
  Award,
  BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- New Feature: Canvas Background Component ---
const CanvasBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: any[] = [];
    const mouse = { x: 0, y: 0, radius: 150 };

    const init = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particles = [];
      const numberOfParticles = (canvas.width * canvas.height) / 15000;
      for (let i = 0; i < numberOfParticles; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          z: Math.random() * 600, // 3D Depth
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 2 + 1
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // 3D Projection
        const scale = 600 / (600 + p.z);
        const x2d = (p.x - centerX) * scale + centerX;
        const y2d = (p.y - centerY) * scale + centerY;

        ctx.fillStyle = `rgba(46, 204, 113, ${scale})`;
        ctx.beginPath();
        ctx.arc(x2d, y2d, p.size * scale, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const scale2 = 600 / (600 + p2.z);
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            ctx.strokeStyle = `rgba(46, 204, 113, ${(1 - dist / 150) * scale})`;
            ctx.lineWidth = 0.5 * scale;
            ctx.beginPath();
            ctx.moveTo(x2d, y2d);
            ctx.lineTo((p2.x - centerX) * scale2 + centerX, (p2.y - centerY) * scale2 + centerY);
            ctx.stroke();
          }
        }
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', init);
    init();
    animate();
    return () => {
      window.removeEventListener('resize', init);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} id="bg-canvas" className="fixed inset-0 z-[-1] pointer-events-none" />;
};

// --- New Feature: Custom Cursor Component ---
const CustomCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      if (dotRef.current && outlineRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        outlineRef.current.style.transform = `translate3d(${e.clientX - 17.5}px, ${e.clientY - 17.5}px, 0)`;
      }
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={outlineRef} className="cursor-outline" />
    </>
  );
};

// --- Existing Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Mission', href: '#mission' },
    { name: 'Projects', href: '#projects' },
    { name: 'Team', href: '#team' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-[10000] transition-all duration-300 ${isScrolled ? 'glass-nav py-3 scrolled' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 group cursor-pointer logo-glitch">
          <div className="w-10 h-10 bg-neon-green rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(46,204,113,0.5)] group-hover:rotate-[360deg] transition-transform duration-700">
            <Leaf className="text-deep-forest" size={24} />
          </div>
          <span className="text-xl font-bold tracking-tighter text-white group-hover:text-neon-green transition-colors">EWB <span className="text-neon-green group-hover:text-white transition-colors">MLRIT</span></span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-slate-300 nav-link">
              {link.name}
            </a>
          ))}
          <a href="#contact" className="px-5 py-2 bg-neon-green text-deep-forest rounded-full text-sm font-bold nav-btn nav-btn-pulse shadow-[0_0_20px_rgba(46,204,113,0.3)] flex items-center justify-center">
            Join Chapter
          </a>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full glass-nav border-t border-white/10 p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-slate-300 nav-link">
                  {link.name}
                </a>
              ))}
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="w-full py-3 bg-neon-green text-deep-forest rounded-xl font-bold flex items-center justify-center">
                Join Chapter
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center z-10">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald/20 border border-emerald/30 text-neon-green text-xs font-bold mb-6">
            <Zap size={14} />
            <span>ENGINEERING FOR SUSTAINABILITY</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 tracking-tight">
            Empowering <br /> <span className="text-gradient">Communities</span> <br /> Through Tech.
          </h1>
          <p className="text-lg text-slate-400 mb-8 max-w-lg">
            Engineers Without Borders MLRIT Chapter is dedicated to creating innovative, sustainable solutions for real-world challenges.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="px-8 py-4 bg-neon-green text-deep-forest rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-[0_0_30px_rgba(46,204,113,0.3)]">
              Explore Projects <ArrowRight size={20} />
            </a>
            <a href="#mission" className="px-8 py-4 border border-white/20 rounded-xl font-bold hover:bg-white/5 transition-colors flex items-center justify-center">
              Our Mission
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }} className="relative hidden md:block">
          <div className="relative z-10 glass-card p-8 rounded-3xl border-white/10 animate-float">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <Globe className="text-neon-green mb-3" size={32} />
                <h3 className="font-bold text-xl">Global</h3>
                <p className="text-xs text-slate-400">Impact across borders</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <Cpu className="text-neon-green mb-3" size={32} />
                <h3 className="font-bold text-xl">Tech</h3>
                <p className="text-xs text-slate-400">Smart engineering</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <Users className="text-neon-green mb-3" size={32} />
                <h3 className="font-bold text-xl">150+</h3>
                <p className="text-xs text-slate-400">Active members</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <Zap className="text-neon-green mb-3" size={32} />
                <h3 className="font-bold text-xl">20+</h3>
                <p className="text-xs text-slate-400">Projects completed</p>
              </div>
            </div>
          </div>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-neon-green/20 blur-[80px] rounded-full"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald/20 blur-[80px] rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
};

const Mission = () => {
  return (
    <section id="mission" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Core Mission</h2>
          <div className="w-20 h-1 bg-neon-green mx-auto rounded-full"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div whileHover={{ y: -10 }} className="glass-card p-10 rounded-3xl border-white/10">
            <div className="w-16 h-16 bg-neon-green/10 rounded-2xl flex items-center justify-center mb-6 border border-neon-green/20">
              <Award className="text-neon-green" size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4">IUCEE Partnership</h3>
            <p className="text-slate-400 leading-relaxed">Collaborating with IUCEE to transform engineering education and foster global competencies.</p>
          </motion.div>
          <motion.div whileHover={{ y: -10 }} className="glass-card p-10 rounded-3xl border-white/10">
            <div className="w-16 h-16 bg-neon-green/10 rounded-2xl flex items-center justify-center mb-6 border border-neon-green/20">
              <Zap className="text-neon-green" size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4">IEEE Standards</h3>
            <p className="text-slate-400 leading-relaxed">Adhering to IEEE technical standards and ethics for robust and socially responsible solutions.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    { title: "VahanHub", desc: "Smart vehicle monitoring for campus efficiency.", icon: <Car size={40} />, tags: ["IoT", "Sustainability"], color: "from-emerald/20 to-neon-green/5" },
    { title: "Smart Dustbin", desc: "Automated waste management with IoT sensors.", icon: <Trash2 size={40} />, tags: ["Automation", "Eco-Tech"], color: "from-neon-green/20 to-emerald/5" }
  ];
  return (
    <section id="projects" className="py-24 bg-black/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div><h2 className="text-4xl font-bold mb-4">Featured Projects</h2><p className="text-slate-400 max-w-md">Innovative solutions by chapter members.</p></div>
          <a href="#projects" className="text-neon-green font-bold flex items-center gap-2 hover:gap-4 transition-all">View All <ArrowRight size={20} /></a>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((p, i) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.2 }} className="glass-card p-1 rounded-3xl overflow-hidden group">
              <div className={`bg-gradient-to-br ${p.color} p-10 h-full rounded-[calc(1.5rem-1px)] flex flex-col`}>
                <div className="w-20 h-20 bg-white/5 rounded-2xl flex items-center justify-center mb-8 border border-white/10 group-hover:scale-110 transition-transform"><div className="text-neon-green">{p.icon}</div></div>
                <h3 className="text-3xl font-bold mb-4">{p.title}</h3>
                <p className="text-slate-400 mb-8 flex-grow">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mb-8">{p.tags.map(t => <span key={t} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-slate-300">{t}</span>)}</div>
                <button className="w-full py-4 bg-white/5 border border-white/10 rounded-xl font-bold hover:bg-neon-green hover:text-deep-forest transition-all flex items-center justify-center gap-2">Case Study <ExternalLink size={18} /></button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Team = () => {
  const members = [
    { name: "Dr. K. Srinivas Rao", role: "Faculty Advisor", img: "https://picsum.photos/seed/prof1/200/200" },
    { name: "Uday Mopuri", role: "Chapter President", img: "https://picsum.photos/seed/prof2/200/200" },
    { name: "Ananya Sharma", role: "Technical Lead", img: "https://picsum.photos/seed/prof3/200/200" },
    { name: "Rahul Varma", role: "Project Manager", img: "https://picsum.photos/seed/prof4/200/200" },
  ];
  return (
    <section id="team" className="py-24">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-16">Meet the Visionaries</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {members.map((m, i) => (
            <motion.div key={m.name} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }} className="group">
              <div className="relative mb-6 inline-block"><div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-neon-green transition-all"><img src={m.img} className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all" /></div><div className="absolute -bottom-2 -right-2 w-10 h-10 bg-neon-green rounded-full flex items-center justify-center text-deep-forest opacity-0 group-hover:opacity-100 transition-opacity"><Linkedin size={18} /></div></div>
              <h4 className="text-xl font-bold">{m.name}</h4><p className="text-sm text-neon-green font-medium">{m.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="py-12 mt-auto bg-black/30 backdrop-blur-md border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6"><div className="w-8 h-8 bg-neon-green rounded flex items-center justify-center"><Leaf className="text-deep-forest" size={18} /></div><span className="text-xl font-bold tracking-tighter">EWB <span className="text-neon-green">MLRIT</span></span></div>
            <p className="text-slate-400 max-w-sm mb-6">Fostering humanitarian engineering and sustainable development.</p>
            <div className="flex gap-4">{[Github, Linkedin, Mail].map((Icon, i) => <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-neon-green hover:text-deep-forest transition-all"><Icon size={20} /></a>)}</div>
          </div>
          <div><h4 className="font-bold mb-6">Quick Links</h4><ul className="space-y-4 text-slate-400 text-sm">{['Home', 'Projects', 'Team', 'Contact'].map(l => <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-neon-green">{l}</a></li>)}</ul></div>
          <div><h4 className="font-bold mb-6">Contact Us</h4><ul className="space-y-4 text-slate-400 text-sm"><li>ewb@mlrit.ac.in</li><li>MLRIT Chapter, Hyderabad</li></ul></div>
        </div>
        <div className="pt-8 border-t border-white/5 flex justify-between text-xs text-slate-500"><p>© 2026 EWB MLRIT Chapter.</p><div className="flex gap-6"><a href="#">Privacy</a><a href="#">Terms</a></div></div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <CanvasBackground />
      <CustomCursor />
      <div id="content-tilt-wrapper">
        <Navbar />
        <main>
          <Hero />
          <Mission />
          <Projects />
          <Team />
        </main>
        <Footer />
      </div>
    </div>
  );
}