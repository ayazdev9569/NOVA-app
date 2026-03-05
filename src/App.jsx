import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { 
  Moon, Sun, Menu, X, ArrowRight, Zap, Shield, Globe, 
  LayoutDashboard, Users, Settings, FileText, BarChart3, 
  Bell, Search, ChevronDown, LogOut, Plus, Trash2, Edit2,
  CheckCircle, Clock, Star, Mail, MapPin, Phone, Send
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar 
} from 'recharts';

// --- TYPES ---
// @type {('dark' | 'light')} Theme
// @type {('home' | 'about' | 'services' | 'contact' | 'dashboard' | 'login')} Page

// @typedef {Object} NavItem
// @property {string} label
// @property {Page} id

// --- MOCK DATA ---
const STATS_DATA = [
  { name: 'Mon', users: 400, revenue: 2400 },
  { name: 'Tue', users: 300, revenue: 1398 },
  { name: 'Wed', users: 200, revenue: 9800 },
  { name: 'Thu', users: 278, revenue: 3908 },
  { name: 'Fri', users: 189, revenue: 4800 },
  { name: 'Sat', users: 239, revenue: 3800 },
  { name: 'Sun', users: 349, revenue: 4300 },
];

const TESTIMONIALS = [
  { id: 1, name: "Sarah Johnson", role: "CTO, TechFlow", text: "The most seamless integration we've ever experienced. Truly next-gen.", rating: 5 },
  { id: 2, name: "Michael Chen", role: "Founder, StartUp", text: "Aesthetics and performance combined. Our conversion rate doubled.", rating: 5 },
  { id: 3, name: "Elena Rodriguez", role: "Design Lead, CreativeX", text: "Finally, a platform that understands modern UI/UX standards.", rating: 4 },
];

// --- COMPONENTS ---

// 1. Theme Context & Hook
const ThemeContext = React.createContext({ theme: 'dark', toggleTheme: () => {} });

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'dark';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

const useTheme = () => React.useContext(ThemeContext);

// 2. UI Primitives
const GlassCard = ({ children, className = "", hover = true }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, boxShadow: "0 20px 40px -10px rgba(0,0,0,0.3)" } : {}}
      className={`
        relative overflow-hidden rounded-3xl p-6 
        bg-white/5 dark:bg-black/20 backdrop-blur-xl
        border border-white/10 dark:border-white/5
        shadow-xl shadow-black/5
        ${className}
      `}
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-50" />
      {children}
    </motion.div>
  );
};

const Button = ({ children, variant = 'primary', className = "", onClick }) => {
  const base = "px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 relative overflow-hidden group";
  const styles = {
    primary: "bg-accent text-white shadow-lg shadow-accent/25 hover:shadow-accent/40 hover:scale-105",
    secondary: "bg-white/10 dark:bg-white/5 text-foreground hover:bg-white/20 dark:hover:bg-white/10 border border-white/10",
    outline: "border border-accent text-accent hover:bg-accent/10"
  };
  
  return (
    <motion.button 
      whileTap={{ scale: 0.95 }}
      className={`${base} ${styles[variant]} ${className}`}
      onClick={onClick}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      )}
    </motion.button>
  );
};

// 3. Sections
const Navbar = ({ setPage, currentPage }) => {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'My Work', id: 'my-work' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-3' : 'py-6'}`}>
      <div className={`
        mx-auto max-w-7xl px-6 rounded-full transition-all duration-300 border border-transparent
        ${scrolled ? 'bg-white/70 dark:bg-black/50 backdrop-blur-md border-white/20 shadow-lg mx-4 lg:mx-auto' : ''}
      `}>
        <div className="flex items-center justify-between h-16">
          <div 
            className="text-2xl font-bold tracking-tighter cursor-pointer flex items-center gap-2"
            onClick={() => setPage('home')}
          >
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-white font-serif italic">N</div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
              NOVA
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setPage(item.id)}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  currentPage === item.id ? 'text-accent' : 'text-gray-600 dark:text-gray-300'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => setPage('dashboard')}
              className="text-sm font-medium px-4 py-2 rounded-full bg-gray-900 dark:bg-white text-white dark:text-black hover:opacity-90 transition-opacity"
            >
              Dashboard
            </button>
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-white/10 transition-colors"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button onClick={toggleTheme} className="p-2">
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-4 right-4 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-6 border border-gray-200 dark:border-gray-800 md:hidden flex flex-col gap-4"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setPage(item.id); setIsOpen(false); }}
                className="text-left py-2 text-lg font-medium border-b border-gray-100 dark:border-gray-800"
              >
                {item.label}
              </button>
            ))}
            <Button onClick={() => { setPage('dashboard'); setIsOpen(false); }} className="w-full justify-center mt-2">
              Go to Dashboard
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ setPage }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-pink-500/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-6 border border-accent/20">
            v2.0 Now Available
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8">
            Design Beyond <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
              Imagination
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Experience the next generation of digital interfaces. 
            Seamlessly blending glassmorphism, neumorphism, and fluid motion.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button onClick={() => setPage('services')}>
              Explore Features <ArrowRight size={18} />
            </Button>
            <Button variant="secondary" onClick={() => setPage('contact')}>
              Contact Sales
            </Button>
          </div>
        </motion.div>

        {/* Hero Visual */}
        <motion.div 
          initial={{ opacity: 0, y: 100, rotateX: 20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mt-20 relative mx-auto max-w-4xl perspective-1000"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-gray-900/50 backdrop-blur-sm">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-purple-500/10 pointer-events-none" />
            <img 
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" 
              alt="Dashboard Preview" 
              className="w-full h-auto opacity-90 hover:opacity-100 transition-opacity duration-500"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { icon: <Zap />, title: "Lightning Fast", desc: "Optimized for speed with edge caching and minimal load times." },
    { icon: <Shield />, title: "Secure by Design", desc: "Enterprise-grade security with end-to-end encryption." },
    { icon: <Globe />, title: "Global Scale", desc: "Deploy worldwide with our distributed network infrastructure." },
  ];

  return (
    <section className="py-24 px-6 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Why Choose Nova?</h2>
          <p className="text-gray-600 dark:text-gray-400">Everything you need to build the future.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <GlassCard key={i} className="group">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{f.desc}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
  return (
    <section className="py-20 border-y border-gray-200 dark:border-gray-800 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {[ 
          { label: "Active Users", val: "100k+" },
          { label: "Countries", val: "150+" },
          { label: "Uptime", val: "99.99%" },
          { label: "Support", val: "24/7" }
        ].map((stat, i) => (
          <div key={i} className="space-y-2">
            <div className="text-4xl md:text-5xl font-bold text-accent">{stat.val}</div>
            <div className="text-sm text-gray-500 uppercase tracking-wider font-semibold">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Trusted by Experts</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <GlassCard key={t.id} className="flex flex-col justify-between h-full">
              <div>
                <div className="flex gap-1 text-yellow-500 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < t.rating ? "currentColor" : "none"} className={i < t.rating ? "" : "text-gray-600"} />
                  ))}
                </div>
                <p className="text-lg italic mb-6 text-gray-700 dark:text-gray-300">"{t.text}"</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-200 to-gray-400" />
                <div>
                  <div className="font-bold">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.role}</div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = ({ setPage }) => (
  <footer className="bg-gray-50 dark:bg-gray-900 pt-20 pb-10 px-6 border-t border-gray-200 dark:border-gray-800">
    <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
      <div className="col-span-1 md:col-span-2">
        <div className="text-2xl font-bold mb-4 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-white font-serif italic">N</div>
          NOVA
        </div>
        <p className="text-gray-600 dark:text-gray-400 max-w-sm mb-6">
          Pioneering the future of digital interaction through innovative design and robust engineering.
        </p>
        <div className="flex gap-4">
          {['Twitter', 'GitHub', 'LinkedIn'].map(social => (
            <div key={social} className="w-10 h-10 rounded-full bg-white dark:bg-white/5 flex items-center justify-center border border-gray-200 dark:border-gray-700 hover:border-accent cursor-pointer transition-colors">
              <span className="text-xs font-bold">{social[0]}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-bold mb-6">Platform</h4>
        <ul className="space-y-4 text-gray-600 dark:text-gray-400">
          <li className="hover:text-accent cursor-pointer" onClick={() => setPage('services')}>Features</li>
          <li className="hover:text-accent cursor-pointer">Integrations</li>
          <li className="hover:text-accent cursor-pointer">Pricing</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-6">Company</h4>
        <ul className="space-y-4 text-gray-600 dark:text-gray-400">
          <li className="hover:text-accent cursor-pointer" onClick={() => setPage('about')}>About Us</li>
          <li className="hover:text-accent cursor-pointer" onClick={() => setPage('contact')}>Contact</li>
          <li className="hover:text-accent cursor-pointer">Careers</li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
      <p>© 2024 Nova Inc. All rights reserved.</p>
      <div className="flex gap-6 mt-4 md:mt-0">
        <span className="hover:text-gray-800 dark:hover:text-white cursor-pointer">Privacy Policy</span>
        <span className="hover:text-gray-800 dark:hover:text-white cursor-pointer">Terms of Service</span>
      </div>
    </div>
  </footer>
);

// --- SUB PAGES ---

const MyWorkPage = () => {
  const projects = [
    { title: "UI/UX Design", type: "Landing Page", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" },
    { title: "Food Express", type: "Mobile App", image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop" },
    { title: "Dashboard", type: "Web App", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" },
  ];

  const blogPosts = [
    { title: "The Future of UI Design", date: "Oct 24, 2024", image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop" },
    { title: "React 19 Features", date: "Nov 12, 2024", image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop" },
    { title: "Mastering Tailwind", date: "Dec 05, 2024", image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=2031&auto=format&fit=crop" },
  ];

  return (
    <div className="pt-20 min-h-screen bg-white dark:bg-black">
      {/* 1. Why Hire Me */}
      <section className="py-20 px-6 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="relative w-72 h-72 md:w-96 md:h-96 shrink-0">
            <div className="absolute inset-0 bg-orange-500 rounded-full blur-2xl opacity-20 animate-pulse-custom" />
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Why You <span className="text-orange-500">Hire Me</span> for<br />
              Your Next Projects?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
              I bring a unique blend of creative design and technical engineering. 
              With over 5 years of experience, I've helped startups and enterprises 
              build scalable, user-centric digital products.
            </p>
            
            <div className="flex justify-center md:justify-start gap-12 mb-10">
              <div>
                <div className="text-3xl font-bold">400+</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">Project Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold">50+</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">Industry Covered</div>
              </div>
            </div>
            
            <Button className="!bg-transparent !text-orange-500 border border-orange-500 hover:!bg-orange-500 hover:!text-white">
              Hire Me
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Portfolio */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-2">Let's Have a Look at</h2>
              <h2 className="text-4xl font-bold text-orange-500">my Portfolio</h2>
            </div>
            <Button className="!bg-orange-500 !text-white hover:!bg-orange-600">See More</Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((p, i) => (
              <GlassCard key={i} className="group !p-0 overflow-hidden cursor-pointer">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={p.image} 
                    alt={p.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="text-sm text-orange-500 font-bold mb-1">{p.type}</div>
                  <h3 className="text-xl font-bold">{p.title}</h3>
                </div>
              </GlassCard>
            ))}
          </div>

          <div className="text-center mt-16">
            <div className="flex justify-center gap-4 mb-6">
              {['UI/UX Design', 'Landing Page', 'Wireframe'].map(tag => (
                <span key={tag} className="px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-sm font-medium text-gray-600 dark:text-gray-300">
                  {tag}
                </span>
              ))}
            </div>
            <h3 className="text-2xl font-bold mb-2">Food Express - Food Delivery Solution <span className="text-orange-500">➔</span></h3>
            <p className="text-gray-500 max-w-2xl mx-auto">
              A complete mobile application design for a food delivery startup, focusing on seamless user experience and quick checkout flow.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Testimonials (Dark) */}
      <section className="py-24 px-6 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-2">Testimonials that</h2>
            <h2 className="text-4xl font-bold text-orange-500">Speak to My Results</h2>
            <p className="text-gray-400 mt-6 max-w-xl mx-auto">
              Don't just take my word for it. Here's what clients and partners have to say about our collaboration.
            </p>
          </div>

          <div className="relative">
             {/* Simple testimonial card for now */}
             <div className="bg-white/5 border border-white/10 rounded-2xl p-10 backdrop-blur-sm">
                <div className="flex gap-1 text-orange-500 justify-center mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                </div>
                <p className="text-2xl italic font-light mb-8 text-gray-200">
                  "Working with Alex was a game-changer. The attention to detail and technical expertise helped us launch 2 weeks ahead of schedule."
                </p>
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-700 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop" className="w-full h-full object-cover" />
                  </div>
                  <div className="text-left">
                    <div className="font-bold">Henry Arthur</div>
                    <div className="text-sm text-gray-400">CEO, TechSpace</div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 4. CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-2">Have An Awesome Project</h2>
          <h2 className="text-4xl font-bold text-orange-500 mb-10">Idea? Let's Discuss</h2>
          
          <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-full p-2 pl-6 mb-8 border border-gray-200 dark:border-gray-700">
            <Mail className="text-gray-400 mr-4" />
            <input 
              type="email" 
              placeholder="Enter Email Address" 
              className="bg-transparent border-none outline-none flex-1 placeholder-gray-500"
            />
            <Button className="!bg-orange-500 !text-white hover:!bg-orange-600 !rounded-full !px-8">
              Send
            </Button>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-500">
            <span className="flex items-center gap-2"><CheckCircle size={14} className="text-orange-500"/> 4.9/5 Average Ratings</span>
            <span className="flex items-center gap-2"><CheckCircle size={14} className="text-orange-500"/> 25+ Winning Awards</span>
            <span className="flex items-center gap-2"><CheckCircle size={14} className="text-orange-500"/> Certified Product Designer</span>
          </div>
        </div>
      </section>

      {/* 5. Orange Banner */}
      <div className="bg-orange-500 py-4 overflow-hidden whitespace-nowrap">
        <div className="flex gap-8 text-white font-bold text-lg uppercase tracking-wider animate-marquee">
          {['Design', 'App Design', 'Dashboard', 'Wireframe', 'User Research', 'Prototyping', 'Development'].map((item, i) => (
            <span key={i} className="flex items-center gap-8">
              {item} <span className="text-white/50">+</span>
            </span>
          ))}
           {['Design', 'App Design', 'Dashboard', 'Wireframe', 'User Research', 'Prototyping', 'Development'].map((item, i) => (
            <span key={`dup-${i}`} className="flex items-center gap-8">
              {item} <span className="text-white/50">+</span>
            </span>
          ))}
        </div>
      </div>

      {/* 6. Blog */}
      <section className="py-24 px-6 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-2">From my</h2>
              <h2 className="text-4xl font-bold">blog post</h2>
            </div>
            <Button className="!bg-orange-500 !text-white hover:!bg-orange-600">View All</Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.map((post, i) => (
              <GlassCard key={i} className="!p-0 overflow-hidden group cursor-pointer">
                 <div className="h-56 overflow-hidden relative">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold">
                      {post.date}
                    </div>
                 </div>
                 <div className="p-6 relative">
                    <h3 className="text-xl font-bold mb-4 pr-10">{post.title}</h3>
                    <div className="absolute bottom-6 right-6 w-10 h-10 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center group-hover:-rotate-45 transition-transform duration-300">
                      <ArrowRight size={18} />
                    </div>
                 </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const AboutPage = () => {
  const experiences = [
    { 
      company: "Self-Employed, NYC", 
      period: "Sep 2020 - July 2023", 
      role: "Visual Designer", 
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      dotColor: "bg-red-500"
    },
    { 
      company: "Insightancer", 
      period: "Aug 2016 - Sep 2020", 
      role: "UI/UX Designer", 
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      dotColor: "bg-gray-800 dark:bg-gray-400"
    },
    { 
      company: "KG Design Studio", 
      period: "Sep 2015 - Aug 2016", 
      role: "Web Designer", 
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      dotColor: "bg-red-500"
    }
  ];

  const technologies = [
    { name: "Shopify", icon: "🛍️", level: "Expert" },
    { name: "Express", icon: "🚂", level: "Advanced" },
    { name: "Git/GitHub", icon: "🐙", level: "Expert" },
    { name: "Tailwind CSS", icon: "🎨", level: "Expert" },
    { name: "React", icon: "⚛️", level: "Advanced" },
    { name: "Remix", icon: "💿", level: "Intermediate" },
  ];

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-24">
          <h1 className="text-5xl font-bold mb-6">My Work Experience</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            A chronological journey through my professional career.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mb-32">
          {/* Vertical Dotted Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px border-l-2 border-dotted border-gray-300 dark:border-gray-700 md:-translate-x-1/2" />

          <div className="space-y-16">
            {experiences.map((item, i) => (
              <div key={i} className="relative flex flex-col md:flex-row items-start md:items-center">
                
                {/* Left Side: Company & Date (Desktop) */}
                <div className="hidden md:block w-1/2 pr-12 text-right">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{item.company}</h3>
                  <p className="text-sm text-gray-500 mt-1 font-medium">{item.period}</p>
                </div>

                {/* Center Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-[5px] md:-translate-x-1/2 w-3 h-3 rounded-full border-2 border-white dark:border-gray-900 z-10 shadow-sm">
                   <div className={`w-full h-full rounded-full ${item.dotColor}`} />
                </div>

                {/* Right Side: Role & Desc (Desktop) / All Content (Mobile) */}
                <div className="w-full md:w-1/2 pl-12 md:pl-12">
                  {/* Mobile Header */}
                  <div className="md:hidden mb-2">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{item.company}</h3>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">{item.period}</p>
                  </div>
                  
                  <h4 className="text-2xl font-bold mb-3 text-gray-800 dark:text-gray-100">{item.role}</h4>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technologies Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold mb-16">Technologies & Skills</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {technologies.map((tech, i) => (
              <GlassCard key={i} className="flex flex-col items-center justify-center p-8 hover:border-accent/50 transition-all duration-300 group">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300 filter drop-shadow-lg">{tech.icon}</div>
                <h3 className="font-bold text-lg mb-1">{tech.name}</h3>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300">
                  {tech.level}
                </span>
              </GlassCard>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const ServicesPage = () => (
  <div className="pt-32 pb-20 px-6 min-h-screen">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4">Premium Services</h1>
        <p className="text-gray-600 dark:text-gray-400">Tailored solutions for your business needs.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <GlassCard key={i} className="h-full flex flex-col">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl mb-6 flex items-center justify-center text-white">
              <LayoutDashboard size={24} />
            </div>
            <h3 className="text-2xl font-bold mb-3">Enterprise Solution {i}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow">
              Comprehensive package including 24/7 support, dedicated account manager, and custom integrations.
            </p>
            <ul className="space-y-2 mb-8 text-sm text-gray-600 dark:text-gray-400">
              <li className="flex items-center gap-2"><CheckCircle size={14} className="text-accent"/> Unlimited Projects</li>
              <li className="flex items-center gap-2"><CheckCircle size={14} className="text-accent"/> Analytics Dashboard</li>
              <li className="flex items-center gap-2"><CheckCircle size={14} className="text-accent"/> Priority Support</li>
            </ul>
            <Button variant="outline" className="w-full justify-center">Learn More</Button>
          </GlassCard>
        ))}
      </div>
    </div>
  </div>
);

const ContactPage = () => (
  <div className="pt-32 pb-20 px-6 min-h-screen">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
      <div>
        <h1 className="text-5xl font-bold mb-6">Let's Talk</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-12">
          Ready to start your next project? Fill out the form and our team will get back to you within 24 hours.
        </p>
        
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
              <Mail size={20} />
            </div>
            <div>
              <div className="text-sm text-gray-500">Email Us</div>
              <div className="font-bold">hello@nova.design</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
              <Phone size={20} />
            </div>
            <div>
              <div className="text-sm text-gray-500">Call Us</div>
              <div className="font-bold">+1 (555) 000-0000</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
              <MapPin size={20} />
            </div>
            <div>
              <div className="text-sm text-gray-500">Visit Us</div>
              <div className="font-bold">123 Innovation Dr, Tech City</div>
            </div>
          </div>
        </div>
      </div>

      <GlassCard className="p-8 lg:p-12">
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold">First Name</label>
              <input type="text" className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors" placeholder="John" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold">Last Name</label>
              <input type="text" className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors" placeholder="Doe" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold">Email</label>
            <input type="email" className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors" placeholder="john@example.com" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold">Message</label>
            <textarea rows={4} className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors" placeholder="Tell us about your project..." />
          </div>
          <Button className="w-full justify-center py-4 text-lg">
            Send Message <Send size={18} />
          </Button>
        </form>
      </GlassCard>
    </div>
  </div>
);

// --- DASHBOARD SYSTEM ---

const LoginPage = ({ onLogin }) => {
  const [showPass, setShowPass] = useState(false);
  
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50 dark:bg-gray-900">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
          <p className="text-gray-500">Enter your credentials to access the dashboard.</p>
        </div>
        
        <GlassCard className="p-8">
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
            <div>
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
                <input 
                  type="email" 
                  defaultValue="admin@nova.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-accent/50 outline-none transition-all"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <Shield className="absolute left-3 top-3 text-gray-400" size={20} />
                <input 
                  type={showPass ? "text" : "password"} 
                  defaultValue="password123"
                  className="w-full pl-10 pr-10 py-2.5 bg-white dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-accent/50 outline-none transition-all"
                />
                <button 
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                >
                  {showPass ? <Shield size={20} /> : <Shield size={20} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-gray-300 text-accent focus:ring-accent" />
                <span className="text-gray-500">Remember me</span>
              </label>
              <a href="#" className="text-accent hover:underline">Forgot Password?</a>
            </div>

            <Button className="w-full justify-center py-3">Sign In</Button>
          </form>
        </GlassCard>
      </motion.div>
    </div>
  );
};

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: sidebarOpen ? 280 : 80 }}
        className="bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 hidden md:flex flex-col fixed h-full z-20"
      >
        <div className="p-6 flex items-center justify-between h-20">
          {sidebarOpen && (
            <span className="text-xl font-bold tracking-tight">NOVA ADMIN</span>
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
            <Menu size={20} />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {[ 
            { id: 'overview', icon: BarChart3, label: 'Overview' },
            { id: 'users', icon: Users, label: 'Users' },
            { id: 'content', icon: FileText, label: 'Content' },
            { id: 'settings', icon: Settings, label: 'Settings' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id 
                  ? 'bg-accent text-white shadow-lg shadow-accent/25' 
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
              }`}
            >
              <item.icon size={20} />
              {sidebarOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <button className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 transition-colors">
            <LogOut size={20} />
            {sidebarOpen && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'md:ml-[280px]' : 'md:ml-[80px]'}`}>
        {/* Top Header */}
        <header className="h-20 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10 px-8 flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <Search className="text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search analytics, users..." 
              className="bg-transparent border-none outline-none w-full placeholder-gray-400"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-gray-700">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold">Alex Morgan</div>
                <div className="text-xs text-gray-500">Super Admin</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500" />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8">
          {activeTab === 'overview' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div>
                <h1 className="text-3xl font-bold mb-2">Dashboard Overview</h1>
                <p className="text-gray-500">Welcome back, here's what's happening today.</p>
              </div>

              {/* Stats Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[ 
                  { label: 'Total Revenue', val: '$54,230', change: '+12%', color: 'text-green-500' },
                  { label: 'Active Users', val: '2,345', change: '+5%', color: 'text-green-500' },
                  { label: 'Bounce Rate', val: '42.3%', change: '-2%', color: 'text-red-500' },
                  { label: 'Active Sessions', val: '12m 30s', change: '+8%', color: 'text-green-500' },
                ].map((stat, i) => (
                  <GlassCard key={i} className="!p-6">
                    <div className="text-gray-500 text-sm mb-1">{stat.label}</div>
                    <div className="text-3xl font-bold mb-2">{stat.val}</div>
                    <div className={`text-xs font-bold ${stat.color}`}>{stat.change} from last month</div>
                  </GlassCard>
                ))}
              </div>

              {/* Charts Section */}
              <div className="grid lg:grid-cols-3 gap-8">
                <GlassCard className="lg:col-span-2 !p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-lg">Revenue Analytics</h3>
                    <select className="bg-gray-100 dark:bg-gray-700 border-none rounded-lg text-sm px-3 py-1 outline-none">
                      <option>Last 7 Days</option>
                      <option>Last 30 Days</option>
                    </select>
                  </div>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={STATS_DATA}>
                        <defs>
                          <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                        <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                          itemStyle={{ color: '#fff' }}
                        />
                        <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </GlassCard>

                <GlassCard className="!p-6">
                  <h3 className="font-bold text-lg mb-6">Traffic Source</h3>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={STATS_DATA}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} vertical={false} />
                        <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip 
                          cursor={{fill: 'transparent'}}
                          contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                        />
                        <Bar dataKey="users" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </GlassCard>
              </div>

              {/* Recent Activity Table */}
              <GlassCard className="!p-0 overflow-hidden">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                  <h3 className="font-bold text-lg">Recent Transactions</h3>
                  <Button variant="secondary" className="!py-2 !px-4 text-xs">View All</Button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 dark:bg-gray-800/50 text-gray-500">
                      <tr>
                        <th className="p-4 font-medium">User</th>
                        <th className="p-4 font-medium">Date</th>
                        <th className="p-4 font-medium">Amount</th>
                        <th className="p-4 font-medium">Status</th>
                        <th className="p-4 font-medium">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                      {[1, 2, 3, 4].map((i) => (
                        <tr key={i} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                          <td className="p-4 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700" />
                            <span className="font-medium">User {i}</span>
                          </td>
                          <td className="p-4 text-gray-500">Oct 24, 2024</td>
                          <td className="p-4 font-medium">$120.00</td>
                          <td className="p-4">
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                              Completed
                            </span>
                          </td>
                          <td className="p-4">
                            <div className="flex gap-2">
                              <button className="p-1 hover:text-accent"><Edit2 size={16} /></button>
                              <button className="p-1 hover:text-red-500"><Trash2 size={16} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </GlassCard>
            </motion.div>
          )}
          
          {activeTab === 'users' && (
             <div className="flex flex-col items-center justify-center h-[60vh] text-gray-500">
                <Users size={48} className="mb-4 opacity-20" />
                <p>User Management Module</p>
             </div>
          )}
        </div>
      </main>
    </div>
  );
};

// --- MAIN APP ---

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // Render Content
  const renderContent = () => {
    if (currentPage === 'dashboard') {
      return isLoggedIn ? <Dashboard /> : <LoginPage onLogin={() => setIsLoggedIn(true)} />;
    }

    return (
      <div className="bg-white dark:bg-black min-h-screen text-gray-900 dark:text-white transition-colors duration-300">
        <Navbar setPage={setCurrentPage} currentPage={currentPage} />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {currentPage === 'home' && (
              <>
                <Hero setPage={setCurrentPage} />
                <Features />
                <Stats />
                <Testimonials />
              </>
            )}
            {currentPage === 'about' && <AboutPage />}
            {currentPage === 'services' && <ServicesPage />}
            {currentPage === 'my-work' && <MyWorkPage />}
            {currentPage === 'contact' && <ContactPage />}
          </motion.div>
        </AnimatePresence>
        
        {currentPage !== 'dashboard' && <Footer setPage={setCurrentPage} />}
      </div>
    );
  };

  return (
    <ThemeProvider>
      {renderContent()}
    </ThemeProvider>
  );
}