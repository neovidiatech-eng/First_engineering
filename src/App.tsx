import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  Menu, 
  X, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Twitter, 
  Globe,
  MessageCircle
} from 'lucide-react';
import { useState, useEffect } from 'react';

// Import Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-white border-b border-brand-navy/10 py-4'}`}>
      <div className="container-custom flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 md:gap-3 group">
          <div className="w-30 h-14 md:w-40 md:h-14 bg-brand-navy rounded-md flex items-center justify-center transition-transform group-hover:rotate-225">
            <img src="/logos.png" alt="Logo" className="w-full h-full md:w-full md:h-full object-contain" />
          </div>
          {/* <span className="text-lg sm:text-xl md:text-2xl font-display font-extrabold tracking-tight text-brand-navy">
            FIRST <span className="text-brand-orange uppercase"> ENGINEERING</span>
          </span> */}
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={`text-sm font-semibold transition-all hover:text-brand-blue ${location.pathname === link.path ? 'border-b-2 border-brand-orange text-brand-navy py-1' : 'text-brand-navy/80 hover:scale-105'}`}
            >
              {link.name}
            </Link>
          ))}
          <a href="https://wa.me/971569720678" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-6 py-2 rounded-full font-bold shadow-lg hover:bg-[#128C7E] hover:shadow-[#25D366]/30 transition-all text-sm flex items-center gap-2">
            <MessageCircle size={18} />
            WhatsApp
          </a>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-brand-navy">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b overflow-hidden"
          >
            <div className="container-custom py-8 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-medium ${location.pathname === link.path ? 'text-brand-orange' : 'text-brand-navy'}`}
                >
                  {link.name}
                </Link>
              ))}
              <a href="https://wa.me/971569720678" target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)} className="bg-[#25D366] text-white px-6 py-3 rounded-md font-bold text-center mt-4 flex items-center justify-center gap-2">
                <MessageCircle size={20} />
                WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-brand-navy text-white pt-20 pb-10">
    <div className="container-custom">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-6">
                     <img src="/logos.png" alt="Logo" className="w-14 h-8 md:w-full md:h-14 object-contain" />

          </Link>
          <p className="text-brand-bone/70 mb-6 leading-relaxed text-sm">
            Leading the transformation of digital construction with smart BIM solutions and engineering precision.
          </p>
          {/* <div className="flex gap-4">
            {[Linkedin, Twitter, Globe].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-orange hover:border-brand-orange transition-all">
                <Icon size={18} />
              </a>
            ))}
          </div> */}
        </div>
        
        <div>
          <h4 className="font-display font-bold text-lg mb-6">Services</h4>
          <ul className="space-y-4 text-sm text-brand-bone/70">
            <li><Link to="/services" className="hover:text-brand-orange transition-colors">BIM Implementation</Link></li>
            <li><Link to="/services" className="hover:text-brand-orange transition-colors">MEP Design</Link></li>
            <li><Link to="/services" className="hover:text-brand-orange transition-colors">VDC Coordination</Link></li>
            <li><Link to="/services" className="hover:text-brand-orange transition-colors">Digital Twin Solutions</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-lg mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-brand-bone/70">
            <li><Link to="/about" className="hover:text-brand-orange transition-colors">Our Story</Link></li>
            <li><Link to="/projects" className="hover:text-brand-orange transition-colors">Case Studies</Link></li>
            <li><Link to="/about" className="hover:text-brand-orange transition-colors">Global Presence</Link></li>
            <li><Link to="/contact" className="hover:text-brand-orange transition-colors">Careers</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-lg mb-6">Get In Touch</h4>
          <ul className="space-y-4 text-sm text-brand-bone/70">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-brand-orange shrink-0" />
              <span>Dubai, UAE | New Administrative Capital, Egypt</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-brand-orange shrink-0" />
              <span>+1 (234) 567-890</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-brand-orange shrink-0" />
              <span>contact@precisionbim.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-bone/50 uppercase tracking-widest">
        <p>© 2026 First Engineering Services FZE. All Rights Reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
      window.scrollTo(0, 0);
    }, [pathname]);
    return null;
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <div className="h-2 bg-brand-orange w-full shrink-0"></div>
      </div>
    </Router>
  );
}
