import { motion } from 'motion/react';
import { 
  Globe, 
  Zap, 
  Award, 
  Users, 
  MapPin, 
  Calendar, 
  Briefcase, 
  Headphones, 
  Eye, 
  Target,
  ArrowRight
} from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Years Experience', val: '5+', icon: Calendar },
    { label: 'Projects Delivered', val: '15+', icon: Briefcase },
    { label: 'Countries Active', val: '3', icon: Globe },
    { label: 'Support Available', val: '24/7', icon: Headphones },
  ];

  const values = [
    {
      title: 'Quality-First Approach',
      desc: 'High-quality, cost-effective solutions meeting the highest standards of safety and environmental responsibility.',
      icon: Award
    },
    {
      title: 'Continuous Innovation',
      desc: 'Continuously adopting cutting-edge technologies and practices to stay at the industry forefront.',
      icon: Zap
    },
    {
      title: 'Client-Centered',
      desc: 'Tailored services that meet the unique needs of each project and client relationship.',
      icon: Users
    },
    {
      title: 'Regional Expertise',
      desc: 'Deep understanding of regional construction standards across UAE, Egypt, and Saudi Arabia.',
      icon: MapPin
    }
  ];

  const regions = [
    {
      name: 'United Arab Emirates',
      role: 'Headquarters',
      details: 'SRTIP, Block C, 124, Sharjah'
    },
    {
      name: 'Egypt',
      role: 'Operations Office',
      details: 'Active project delivery'
    },
    {
      name: 'Saudi Arabia',
      role: 'Regional Projects',
      details: 'Active project delivery'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center bg-brand-navy overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
            alt="BIM Engineering" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-linear-to-r from-brand-navy via-brand-navy/80 to-transparent"></div>
        
        <div className="container-custom relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-brand-orange/20 text-brand-orange font-bold text-sm uppercase tracking-widest mb-6">
              Who We Are
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
              Building the Future with <span className="text-brand-light">Digital Precision</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Company Overview & Stats */}
      <section className="section-padding bg-white relative overflow-hidden">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-extrabold mb-8">Company Overview</h2>
              <div className="space-y-6 text-lg text-brand-dark/80 leading-relaxed">
                <p>
                  First Engineering Services FZE is a leading provider of comprehensive engineering solutions,
                  specializing in Building Information Modeling (BIM) to enhance project efficiency and accuracy.
                </p>
                <p>
                  With a commitment to innovation and client satisfaction, we deliver tailored services that meet the
                  unique needs of each project, ensuring seamless integration and optimal results — from initial design to
                  project completion.
                </p>
                <p>
                  Our commitment to innovation drives us to continually adopt cutting-edge technologies and practices,
                  ensuring we remain at the forefront of the engineering industry.
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="/about.png" 
                  alt="Precision BIM Team" 
                  className="w-full h-[450px] object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 hidden md:block">
                <div className="glass-card rounded-2xl p-8 border-brand-orange/20 border-2">
                  <p className="text-brand-orange font-bold text-lg mb-1">Elite Expertise</p>
                  <p className="text-brand-navy/70">Certified BIM Specialists</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* KPI Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="card-geometric flex items-center gap-6 group hover:border-brand-orange transition-colors"
              >
                <div className="p-4 bg-brand-bone rounded-lg group-hover:bg-brand-navy group-hover:text-white transition-all">
                  <stat.icon size={32} />
                </div>
                <div>
                  <h3 className="text-3xl font-extrabold text-brand-navy mb-1">{stat.val}</h3>
                  <p className="text-sm font-medium text-brand-dark/60 uppercase tracking-wider">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-brand-bone/30">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-extrabold mb-6">Our Core Values</h2>
            <p className="text-lg text-brand-dark/70">
              The principles that guide our work and define our relationship with our clients and partners.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-xl bg-brand-navy/5 flex items-center justify-center text-brand-navy mb-8 group-hover:bg-brand-navy group-hover:text-white transition-all">
                  <value.icon size={28} />
                </div>
                <h4 className="text-xl font-extrabold mb-4">{value.title}</h4>
                <p className="text-brand-dark/60 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-brand-navy text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-orange/10 skew-x-12 translate-x-1/2"></div>
        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 p-12 rounded-3xl"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-brand-orange rounded-lg">
                  <Eye size={32} />
                </div>
                <h2 className="text-3xl font-extrabold text-white m-0">OUR VISION</h2>
              </div>
              <h3 className="text-2xl font-bold text-brand-light mb-6">Leading BIM Solutions Provider</h3>
              <ul className="space-y-4 text-brand-bone/70 text-lg">
                <li className="flex gap-3">
                  <ArrowRight className="shrink-0 mt-1 text-brand-orange" size={20} />
                  <span>To be a leading BIM solutions provider, transforming the construction industry through innovation, efficiency, and collaboration.</span>
                </li>
                <li className="flex gap-3">
                  <ArrowRight className="shrink-0 mt-1 text-brand-orange" size={20} />
                  <span>Setting new standards in digital construction for strategic infrastructure projects across the region and beyond.</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-brand-orange p-12 rounded-3xl text-brand-navy"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-brand-navy text-white rounded-lg">
                  <Target size={32} />
                </div>
                <h2 className="text-3xl font-extrabold text-brand-navy m-0">OUR MISSION</h2>
              </div>
              <h3 className="text-2xl font-bold mb-6">Excellence in Every Deliverable</h3>
              <ul className="space-y-4 text-brand-navy/80 text-lg font-medium">
                <li className="flex gap-3">
                  <ArrowRight className="shrink-0 mt-1" size={20} />
                  <span>Deliver high-quality BIM services that enhance project visualization, coordination, and collaboration at every stage.</span>
                </li>
                <li className="flex gap-3">
                  <ArrowRight className="shrink-0 mt-1" size={20} />
                  <span>Leverage cutting-edge technology and industry expertise to drive sustainable growth in construction.</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Regional Presence */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <span className="text-brand-orange font-bold uppercase tracking-widest text-sm mb-4 block">Our Reach</span>
              <h2 className="text-4xl font-extrabold">Regional Presence</h2>
            </div>
            <p className="max-w-md text-brand-dark/60 text-lg">
              Strategically positioned to serve the most dynamic construction markets in the MENA region.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {regions.map((region, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-default"
              >
                <div className="h-2 w-0 bg-brand-orange group-hover:w-full transition-all duration-500 mb-6"></div>
                <h4 className="text-2xl font-extrabold mb-2">{region.name}</h4>
                <p className="text-brand-orange font-bold text-sm uppercase tracking-wider mb-4">{region.role}</p>
                <div className="flex items-start gap-3 text-brand-dark/60">
                  <MapPin className="shrink-0 mt-1 text-brand-navy" size={18} />
                  <span>{region.details}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

