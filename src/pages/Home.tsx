import { motion } from 'motion/react';
import { 
  ArrowRight, 
  ChevronRight, 
  Layers, 
  Search, 
  Globe, 
  Cpu, 
  Zap,
  CheckCircle2,
  Building2,
  Box,
  Monitor,
  Database
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 pb-20 bg-brand-bone overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-navy/5 -skew-x-12 transform origin-top-right -z-10"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl -z-10"></div>
        
        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
             
              <h1 className="text-5xl md:text-6xl font-extrabold text-brand-navy leading-[1.1] mb-8">
                Empowering Projects with <span className="text-brand-orange">Precision</span>
              </h1>
               <h2 className="text-brand-blue uppercase tracking-[0.2em] font-bold text-sm mb-4">
                Smart Engineering & BIM Solutions
              </h2>
              <p className="text-xl text-brand-dark/70 mb-10 max-w-xl leading-relaxed">
                From initial design to project completion — we deliver comprehensive BIM services that transform complex visions into seamlessly executed realities across the UAE, Egypt, and Saudi Arabia.
              </p>
              <div className="flex flex-wrap gap-4 mb-16">
                <Link to="/services" className="btn-primary">
                  Explore Services <ArrowRight size={18} className="ml-2" />
                </Link>
                <Link to="/projects" className="btn-secondary">
                  View Projects
                </Link>
              </div>

              {/* Hero Stats */}
             
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="aspect-square bg-white/50 backdrop-blur-sm rounded-3xl border border-white p-4 shadow-2xl relative overflow-hidden flex items-center justify-center group">
                <img 
                  src="/hero.png"
                  alt="BIM Modeling" 
                  className="w-full h-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-brand-navy/60 to-transparent rounded-2xl"></div>
                
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-brand-orange rounded-lg flex items-center justify-center">
                      <Zap size={20} />
                    </div>
                    <span className="font-bold text-lg tracking-tight">Advanced VDC Workflows</span>
                  </div>
                  <p className="text-sm text-white/80">Delivering complex infrastructure with millimeter precision.</p>
                </div>
              </div>
            </motion.div>
          </div>
           <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 border-t border-brand-navy/10 pt-10">
                {[
                  { label: 'Successful Projects', val: '15+' },
                  { label: 'Years in BIM', val: '5+' },
                  { label: 'Client Support', val: '24/7' },
                  { label: 'Precision Range', val: 'LOD 300-500' },
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="text-3xl font-extrabold text-brand-navy">{stat.val}</div>
                    <div className="text-[10px] uppercase tracking-wider text-brand-dark/50 font-bold mt-1 leading-tight">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="section-padding bg-white relative">
        <div className="container-custom">
          <div className="flex flex-col items-center text-center mb-20">
            <span className="text-brand-orange font-bold tracking-[0.3em] uppercase text-xs mb-4">WHAT WE DO</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-brand-navy mb-6">Comprehensive Engineering Solutions</h2>
            <p className="text-brand-dark/60 text-lg max-w-3xl mx-auto leading-relaxed">
              Comprehensive engineering solutions powered by cutting-edge technology, from BIM modeling to AI-enhanced construction management.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                title: 'BIM Services', 
                icon: Layers, 
                desc: 'End-to-end BIM from 3D modeling to digital twins',
                color: 'bg-brand-navy' 
              },
              { 
                title: 'Construction Docs', 
                icon: Search, 
                desc: 'Detailed shop drawings and fabrication docs',
                color: 'bg-brand-orange' 
              },
              { 
                title: 'AR/VR Solutions', 
                icon: Globe, 
                desc: 'Immersive visualization and stakeholder reviews',
                color: 'bg-brand-blue' 
              },
              { 
                title: 'AI Services', 
                icon: Cpu, 
                desc: 'AI clash detection, predictive analytics, ML scheduling',
                color: 'bg-brand-sky' 
              },
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-brand-bone/50 p-8 rounded-2xl border border-brand-navy/5 hover:shadow-xl transition-all group"
              >
                <div className={`w-14 h-14 ${service.color} text-white rounded-xl mb-8 flex items-center justify-center shadow-lg transform group-hover:rotate-6 transition-transform`}>
                  <service.icon size={28} />
                </div>
                <h3 className="text-2xl font-bold text-brand-navy mb-4">{service.title}</h3>
                <p className="text-brand-dark/60 leading-relaxed mb-8">{service.desc}</p>
                <Link to="/services" className="text-brand-navy font-bold text-xs uppercase tracking-widest flex items-center gap-2 group-hover:text-brand-orange transition-colors">
                  Learn More <ChevronRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Teaser */}
      <section className="section-padding bg-brand-navy text-white overflow-hidden">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20">
            <div className="max-w-2xl">
              <span className="text-brand-light font-bold tracking-[0.3em] uppercase text-xs mb-4">PORTFOLIO HIGHLIGHTS</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Global Scale. Millimeter Accuracy.</h2>
            </div>
            <Link to="/projects" className="btn-secondary border-brand-light text-brand-light hover:bg-brand-light hover:text-brand-navy">
              View Full Portfolio
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'SAFA TWO',
                loc: 'Dubai, UAE',
                desc: '90-floor luxury tower, 3,200+ clashes resolved, 87% reduction in on-site conflicts',
                lod: '400 → 500',
                img: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=800'
              },
              {
                title: 'CBD Egypt',
                loc: 'New Admin Capital',
                desc: 'Landmark mixed-use development, LOD 500 As-Constructed models all disciplines',
                lod: '400 → 500',
                img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800'
              },
              {
                title: 'Bluewaters Towers',
                loc: 'Dubai, UAE',
                desc: '698 premium apartments, 40 & 50 floors on Bluewaters Island by Meraas',
                lod: '400',
                img: '/image1.jpg'
              }
            ].map((proj, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative h-[500px] rounded-3xl overflow-hidden shadow-2xl"
              >
                <img src={proj.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-linear-to-t from-brand-navy via-brand-navy/20 to-transparent"></div>
                
                <div className="absolute top-6 right-6 bg-brand-orange text-white text-[10px] font-extrabold px-3 py-1 rounded tracking-widest">
                  LOD: {proj.lod}
                </div>

                <div className="absolute bottom-10 left-10 right-10">
                  <p className="text-brand-light text-[10px] font-extrabold uppercase tracking-[0.2em] mb-2">{proj.loc}</p>
                  <h3 className="text-3xl font-extrabold mb-4 text-brand-orange transition-colors">{proj.title}</h3>
                  <p className="text-brand-light text-sm leading-relaxed mb-6  transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-300">
                    {proj.desc}
                  </p>
                  <div className="h-1 w-0 bg-brand-orange group-hover:w-full transition-all duration-500"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process section */}
      <section className="section-padding bg-brand-bone relative overflow-hidden">
        <div className="container-custom relative z-10">
          <div className="flex flex-col items-center text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold text-brand-navy mb-6">Our Process</h2>
            <div className="w-24 h-1 bg-brand-orange mb-8 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
            {/* Connection Line (Desktop) */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-brand-navy/5 -z-10"></div>

            {[
              "Project Analysis & Requirement Study",
              "BIM Strategy & Execution Planning (BEP)",
              "3D Modeling & Multi-Discipline Coordination",
              "Clash Detection & Resolution",
              "Construction Documentation",
              "Final Delivery (LOD 500 / Digital Twin)"
            ].map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-brand-orange flex gap-6 items-start hover:shadow-md transition-shadow"
              >
                <div className="shrink-0 w-10 h-10 bg-brand-navy text-white rounded-full flex items-center justify-center font-bold text-lg">
                  {i + 1}
                </div>
                <p className="font-bold text-brand-navy text-lg leading-tight mt-1">{step}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-brand-navy mb-10 leading-tight">Industries We Serve</h2>
              <div className="space-y-6">
                {[
                  { title: 'High-Rise Developments', icon: Building2 },
                  { title: 'Infrastructure Projects', icon: Zap },
                  { title: 'Residential Communities', icon: CheckCircle2 },
                  { title: 'Commercial Buildings', icon: CheckCircle2 },
                  { title: 'Government & Mega Projects', icon: Globe },
                ].map((industry, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-6 p-4 rounded-xl hover:bg-brand-bone transition-colors group"
                  >
                    <div className="w-12 h-12 bg-brand-navy/5 text-brand-navy rounded-lg flex items-center justify-center group-hover:bg-brand-navy group-hover:text-white transition-all">
                      <industry.icon size={24} />
                    </div>
                    <span className="text-xl font-bold text-brand-navy">{industry.title}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-4/3 rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-brand-orange text-white p-10 rounded-3xl shadow-xl max-w-xs">
                <p className="text-3xl font-extrabold mb-2">100%</p>
                <p className="text-sm font-bold opacity-90 uppercase tracking-widest leading-tight">Regulatory Compliance in UAE & Egypt</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section className="section-padding bg-brand-bone">
        <div className="container-custom">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-extrabold text-brand-navy mb-4">Technology Stack</h2>
            <p className="text-brand-dark/60">Using industry-leading tools to deliver excellence</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {[
              { category: 'DESIGN SOFTWARE', tools: 'Revit · AutoCAD · Tekla', icon: Box },
              { category: 'COORDINATION', tools: 'Navisworks · Solibri · BIM 360', icon: Monitor },
              { category: '4D PLANNING', tools: 'Synchro 4D', icon: Zap },
              { category: 'VISUALIZATION', tools: 'Unity · Enscape', icon: Database },
              { category: 'ADVANCED TECH', tools: 'AI · AR/VR · ML · AI Plugins', icon: Cpu },
            ].map((stack, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-brand-blue text-center group"
              >
                <div className="w-12 h-12 bg-brand-blue/10 text-brand-blue rounded-full mx-auto mb-6 flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-all">
                  <stack.icon size={24} />
                </div>
                <h4 className="text-xs font-extrabold text-brand-blue tracking-[0.2em] mb-4">{stack.category}</h4>
                <p className="font-bold text-brand-navy">{stack.tools}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Home CTA Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="bg-brand-navy rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#abdbe3_1px,transparent_1px)] bg-size-[32px_32px]"></div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 leading-tight">
                Let's Build Something <br className="hidden md:block" /> <span className="text-brand-orange">Extraordinary</span>
              </h2>
              <p className="text-brand-light/70 text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
                From concept to completion, our BIM experts are ready to enhance your project with precision, technology, and seamless coordination.
              </p>
              <Link 
                to="/contact" 
                className="btn-primary bg-brand-orange text-white border-brand-orange hover:bg-white hover:text-brand-navy hover:border-white text-xl px-12 py-5 rounded-full inline-flex"
              >
                Start a Conversation
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
