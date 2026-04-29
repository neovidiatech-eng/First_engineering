import { motion } from 'motion/react';
import { 
  Box, 
  XCircle, 
  Clock, 
  DollarSign, 
  Building, 
  ScrollText,
  FileText,
  Hammer,
  Settings,
  Calculator,
  Eye,
  Smartphone,
  Shield,
  MessageSquare,
  Cpu,
  TrendingUp,
  CheckSquare,
  BarChart,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const serviceCategories = [
    {
      id: '01',
      title: 'BIM SERVICES',
      desc: 'Our flagship offering — comprehensive Building Information Modeling services spanning from early-stage design through to as-built digital twins. We integrate BIM across all disciplines to ensure seamless coordination, clash-free construction, and data-rich handover packages.',
      image: './service1.png',
      subServices: [
        { name: '3D BIM Modeling (Arch, Structural, MEP)', detail: 'Comprehensive 3D modeling across all building disciplines at LOD 300 to LOD 500.', icon: Box },
        { name: 'Clash Detection & Coordination', detail: 'Systematic identification and resolution of spatial conflicts before construction begins.', icon: XCircle },
        { name: '4D Scheduling & Simulation', detail: 'Time-based construction sequence visualization using Synchro 4D for better project phasing.', icon: Clock },
        { name: '5D Cost Estimation & Quantity Takeoff', detail: 'Integrating cost data with BIM models for real-time quantity takeoffs and budget forecasting.', icon: DollarSign },
        { name: 'As-Built BIM Models (LOD 500)', detail: 'Accurate digital twins of completed structures with field survey data for facility management.', icon: Building },
        { name: 'BIM Execution Planning & Strategy', detail: 'Developing comprehensive BIM implementation roadmaps, BEP development, and CDE workflows.', icon: ScrollText }
      ]
    },
    {
      id: '02',
      title: 'CONSTRUCTION DOCUMENTATION',
      desc: 'Detailed, precise construction documentation packages extracted directly from validated BIM models — ensuring zero interpretation gap between design and construction teams on site.',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200',
      subServices: [
        { name: 'Shop Drawings', detail: 'Comprehensive shop drawings across Architectural, Structural, and MEP disciplines at LOD 400 precision.', icon: FileText },
        { name: 'Fabrication Drawings', detail: 'Detailed manufacturing specifications for prefabricated and custom elements — structural steel to precast.', icon: Hammer },
        { name: 'MEP Coordination Drawings', detail: 'Integrated MEP coordination packages ensuring all systems are spatially coordinated and installation-ready.', icon: Settings },
        { name: 'Material Takeoff & BOQ', detail: 'Model-based Bill of Quantities for accurate procurement, waste reduction, and cost control.', icon: Calculator }
      ]
    },
    {
      id: '03',
      title: 'AR / VR SOLUTIONS',
      desc: 'Immersive extended reality experiences that revolutionize how projects are visualized, reviewed, and approved — bridging the gap between digital models and physical understanding for all stakeholders.',
      image: '/service3.png',
      subServices: [
        { name: 'Virtual Walkthroughs & 3D Visualization', detail: 'Immersive exploration of building designs before construction — experience spaces at full scale.', icon: Eye },
        { name: 'AR for On-Site Construction & Inspection', detail: 'Overlay digital information on physical sites for improved installation accuracy and quality control.', icon: Smartphone },
        { name: 'VR Training & Safety Simulations', detail: 'Prepare workers for complex or hazardous scenarios in a safe virtual environment.', icon: Shield },
        { name: 'Interactive Design Reviews', detail: 'Collaborative sessions where all stakeholders interact with virtual models in real-time.', icon: MessageSquare }
      ]
    },
    {
      id: '04',
      title: 'AI SERVICES',
      desc: 'Next-generation artificial intelligence applied to construction — automating complex analysis, predicting risks, and optimizing resource allocation to deliver projects smarter, faster, and more predictably.',
      image: '/service4.png',
      subServices: [
        { name: 'AI-Powered Clash Detection', detail: 'Automated identification and resolution of design conflicts using machine learning algorithms.', icon: Cpu },
        { name: 'Predictive Analytics for Project Risks', detail: 'Forecasting challenges and delays before they impact the timeline using historical data patterns.', icon: TrendingUp },
        { name: 'Automated Model Auditing & Compliance', detail: 'Ensuring BIM models meet industry standards and regulatory requirements automatically.', icon: CheckSquare },
        { name: 'ML for Cost Optimization & Scheduling', detail: 'Using machine learning to identify efficient timelines and resource allocation strategies.', icon: BarChart }
      ]
    }
  ];

  return (
    <div className="pt-20">
      {/* Intro Section */}
      <section className="bg-brand-navy py-24 md:py-32 text-white relative overflow-hidden px-4">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(#abdbe3_1px,transparent_1px)] bg-size-[40px_40px]"></div>
        </div>
        <div className="container-custom relative z-10 text-center max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand-orange font-bold uppercase tracking-[0.4em] text-xs md:text-sm mb-4 md:mb-6 block"
          >
            Our Expertise
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 md:mb-8 leading-tight"
          >
            Comprehensive <br className="hidden md:block" /> <span className="text-brand-light">Engineering Solutions</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-brand-bone/70 leading-relaxed"
          >
            From foundational BIM services to cutting-edge AI and AR/VR, we cover the full spectrum of digital engineering.
          </motion.p>
        </div>
      </section>

      {/* Services Loop */}
      {serviceCategories.map((cat, idx) => (
        <section 
          key={cat.id} 
          className={`py-16 md:py-24 ${idx % 2 === 0 ? 'bg-white' : 'bg-brand-bone/30'}`}
        >
          <div className="container-custom">
            <div className={`flex flex-col lg:items-center gap-12 lg:gap-20 mb-12 lg:mb-20 ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
              <motion.div 
                initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:w-1/2"
              >
                <div className="flex items-center gap-4 md:gap-6 mb-6 md:mb-8">
                  <span className="text-5xl md:text-6xl font-extrabold text-brand-navy/10 leading-none">{cat.id}</span>
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-brand-navy uppercase tracking-tight">{cat.title}</h2>
                </div>
                <p className="text-lg md:text-xl text-brand-dark/70 leading-relaxed mb-8 md:mb-10">
                  {cat.desc}
                </p>
                <Link to="/contact" className="btn-primary w-fit group text-sm md:text-base px-6 md:px-8 py-3 md:py-4">
                  Consult on this Category
                  <ArrowRight className="group-hover:translate-x-2 transition-transform w-4 md:w-5 h-4 md:h-5" />
                </Link>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="lg:w-1/2 relative"
              >
                <div className="aspect-4/3 rounded-3xl overflow-hidden shadow-2xl relative group">
                  <img 
                    src={cat.image} 
                    alt={cat.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-brand-navy/40 to-transparent"></div>
                </div>
                <div className={`absolute -bottom-8 ${idx % 2 === 0 ? '-right-8' : '-left-8'} hidden md:block w-48 h-48 bg-brand-orange rounded-3xl -z-10`}></div>
              </motion.div>
            </div>

            {/* Sub-services Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {cat.subServices.map((sub, sIdx) => (
                <motion.div
                  key={sIdx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: sIdx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 md:p-8 rounded-2xl border border-brand-navy/5 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
                >
                  <div className="w-12 md:w-14 h-12 md:h-14 rounded-xl bg-brand-bone flex items-center justify-center text-brand-navy mb-5 md:mb-6 group-hover:bg-brand-navy group-hover:text-white transition-all">
                    <sub.icon size={24} className="md:w-7 md:h-7" />
                  </div>
                  <h4 className="text-base md:text-lg font-extrabold mb-2 md:mb-3 text-brand-navy">{sub.name}</h4>
                  <p className="text-brand-dark/60 text-xs md:text-sm leading-relaxed">
                    {sub.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Bottom CTA */}
    {/* <section className="relative overflow-hidden section-padding bg-brand-navy text-white text-center">
  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-orange/10 blur-[120px] rounded-full"></div>

  <div className="container-custom relative z-10">
    <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight text-brand-light">
      هل أنت مستعد لرقمنة مشاريعك الإنشائية؟
    </h2>
    
    <p className="text-lg md:text-xl text-brand-bone/80 mb-10 max-w-3xl mx-auto leading-relaxed">
      تواصل مع خبرائنا المهندسين اليوم لاكتشاف كيف يمكن لحلولنا المتكاملة في 
      <span className="text-brand-orange font-semibold text-nowrap"> BIM و AI </span> 
      أن تحول كفاءة عملك وتوفر وقتك وتكاليفك.
    </p>

    <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
      <Link 
        to="/contact" 
        className="group relative px-8 py-4 bg-brand-orange text-brand-navy font-bold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_20px_rgba(255,165,0,0.4)]"
      >
        اطلب عرض سعر الآن
      </Link>
      
      <Link 
        to="/projects" 
        className="px-8 py-4 border-2 border-brand-light text-brand-light font-bold rounded-lg transition-all duration-300 hover:bg-brand-light hover:text-brand-navy"
      >
        استعرض سابقة أعمالنا
      </Link>
    </div>
  </div>
</section> */}
    </div>
  );
};

export default Services;

