import { motion } from 'motion/react';
import { ArrowRight, MapPin, Building2, HardHat, CheckCircle2 } from 'lucide-react';

const projects = [
  {
    id: '01',
    title: 'SAFA TWO — 90-Floor Luxury Tower',
    location: 'Dubai, UAE',
    status: 'Ongoing',
    client: 'DAMAC Properties',
    contractor: 'CSCEC Middle East',
    description: 'Futuristic 330-meter, 1.4M sq.ft tower branded by De Grisogono, inspired by signature rubies. Diamond-cut crystalline glass facade with 9,500+ custom panels.',
    highlights: ['3,200+ clashes resolved pre-construction', '87% reduction in on-site conflicts', 'Custom Dynamo scripts reduced modeling time by 35%'],
    bimLevel: 'LOD 400 → LOD 500',
    image: '/projects/safa-two.png'
  },
  {
    id: '02',
    title: 'Bluewaters Causeway Towers',
    location: 'Dubai, UAE',
    status: 'Active',
    client: 'Meraas Holding / Dubai Holding RE',
    contractor: 'CSCEC Middle East',
    description: "Luxury waterfront development with Bluewaters Bay Towers 1 & 2 (40 and 50 floors). 698 premium apartments and 4 exclusive penthouses on Dubai's iconic Bluewaters Island.",
    highlights: ['LOD 400 shop drawings', '4D/5D integration'],
    bimLevel: 'LOD 400',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: '03',
    title: 'Central Business District (CBD East — Phase 1)',
    location: 'New Administrative Capital, Egypt',
    status: 'Active',
    client: 'NUCA (New Urban Communities Authority)',
    contractor: 'CSCEC & Egyptian Government',
    description: "Landmark mixed-use development in Egypt's New Administrative Capital. LOD 500 As-Constructed BIM across Architecture, Structure, Interior Design, Facade, and MEP.",
    highlights: ['Designed for multinational corporations', 'Government & entertainment facilities'],
    bimLevel: 'LOD 400 → LOD 500',
    image: '/projects/cbd-east.png'
  },
  {
    id: '04',
    title: 'Speed Park Track — Qiddiya',
    location: 'Riyadh, Saudi Arabia',
    status: '2025 Target',
    client: 'Qiddiya Investment Company',
    contractor: 'ELSEIF',
    description: "World-class motorsport facility featuring 'The Blade' — the world's first cantilevered track section. 21 corners, dual open/street circuits, top speed 325+ km/h.",
    highlights: ['Comprehensive rebar LOD 400 modeling', 'Detailed shop drawings'],
    bimLevel: 'LOD 400',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: '05',
    title: 'Jumeirah Residential Tower (JVC)',
    location: 'Jumeirah Village Circle, Dubai',
    status: '2024',
    client: 'Seventh Key',
    contractor: 'Dartec (Consultant)',
    description: 'High-rise residential tower — Ground Floor + 4 Podium + 34 Mixed-use Floors. Structural design review and quantity takeoffs.',
    highlights: ['3D BIM modeling', 'Clash detection', 'IFC models', 'Structural drawings'],
    bimLevel: 'LOD 300',
    image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: '06',
    title: 'Simplex Apartment Tower',
    location: 'Dubai, UAE',
    status: '2025',
    client: 'Omniyat',
    contractor: 'Inovo',
    description: 'Premium Omniyat residential tower — Interior Design BIM modeling at LOD 400. Detailed 3D modeling for installation accuracy.',
    highlights: ['Interior Design BIM modeling', 'Installation accuracy across all elements'],
    bimLevel: 'LOD 400 (ID)',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: '07',
    title: 'Roshin Family Standard Villas',
    location: 'Saudi Arabia',
    status: '2024',
    client: 'Roshin',
    contractor: 'Abr Contracting',
    description: 'Precast design and BIM for residential villa development. Detailed 3D modeling for precast elements and MEP clash coordination.',
    highlights: ['Precast fabrication shop drawings', 'Assembly coordination'],
    bimLevel: 'LOD 300 → LOD 400',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: '08',
    title: 'Mashreq Bank Headquarters',
    location: 'UAE',
    status: '2020',
    client: 'Mashreq Bank',
    contractor: 'ACC',
    description: 'Full BIM lifecycle implementation for landmark corporate headquarters. LOD 500 model integrated with asset management systems.',
    highlights: ['Digital twin capabilities', 'Energy analysis', 'Space management'],
    bimLevel: 'LOD 400 → LOD 500',
    image: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: '09',
    title: 'Boulevard Point Tower',
    location: 'Downtown Dubai, UAE',
    status: '2019',
    client: 'Emaar',
    contractor: 'ACC',
    description: 'Premium Emaar residential tower in Downtown Dubai. Comprehensive BIM with LOD 500 integration for facility management.',
    highlights: ['Digital twin capabilities', 'Long-term operational efficiency'],
    bimLevel: 'LOD 400 → LOD 500',
    image: 'https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: '10',
    title: 'Fountain View Towers',
    location: 'Downtown Dubai, UAE',
    status: '2021',
    client: 'Emaar',
    contractor: 'ACC',
    description: 'Iconic luxury towers with views of the Dubai Fountain. LOD 500 as-built model integrated with CMMS.',
    highlights: ['Streamlined maintenance planning', 'Energy analysis', 'Sustainability tracking'],
    bimLevel: 'LOD 500',
    image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&q=80&w=1200'
  },
];

const Projects = () => (
  <div className="pt-20">
    {/* Hero Section */}
    <section className="bg-brand-navy py-20 md:py-24 text-white px-4">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <h2 className="text-brand-orange uppercase tracking-[0.2em] font-bold text-xs md:text-sm mb-4 md:mb-6">Our Portfolio</h2>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 md:mb-8 leading-tight">
            Landmark Projects Across the <span className="text-brand-blue">Middle East</span>
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-2xl">
            Delivering precision BIM services at the highest levels of detail for the region's most iconic developments.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Projects Grid */}
    <section className="py-16 md:py-24 bg-brand-bone/30 px-4">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
          {projects.map((proj, i) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i % 2 * 0.1, duration: 0.5 }}
              className="group bg-white rounded-3xl overflow-hidden border border-brand-navy/5 shadow-xl hover:shadow-2xl transition-all duration-500 flex flex-col"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 bg-brand-navy/90 backdrop-blur-md text-white text-[10px] font-black px-4 py-2 rounded-full tracking-[0.2em]">
                  {proj.id}
                </div>
                <div className="absolute top-6 right-6 bg-brand-orange text-white text-[10px] font-black px-4 py-2 rounded-full tracking-[0.2em]">
                  {proj.bimLevel}
                </div>
                <div className="absolute inset-0 bg-linear-to-t from-brand-navy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="p-6 md:p-8 lg:p-10 flex flex-col grow">
                <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-4">
                  <div className="flex items-center gap-1.5 text-brand-orange text-[9px] md:text-[10px] font-black uppercase tracking-widest">
                    <MapPin size={12} />
                    {proj.location}
                  </div>
                  <div className="text-gray-400 text-[10px]">•</div>
                  <div className="text-brand-blue text-[9px] md:text-[10px] font-black uppercase tracking-widest">
                    {proj.status}
                  </div>
                </div>

                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-brand-navy mb-4 md:mb-6 group-hover:text-brand-blue transition-colors">
                  {proj.title}
                </h3>

                <p className="text-sm md:text-base text-gray-600 mb-6 md:mb-8 leading-relaxed">
                  {proj.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8 p-5 md:p-6 bg-brand-bone/50 rounded-2xl">
                  <div className="space-y-1">
                    <p className="text-[9px] md:text-[10px] uppercase tracking-wider text-gray-400 font-bold">Client</p>
                    <div className="flex items-center gap-2 text-brand-navy font-bold text-xs md:text-sm">
                      <Building2 size={16} className="text-brand-blue shrink-0" />
                      <span className="truncate">{proj.client}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] md:text-[10px] uppercase tracking-wider text-gray-400 font-bold">Contractor</p>
                    <div className="flex items-center gap-2 text-brand-navy font-bold text-xs md:text-sm">
                      <HardHat size={16} className="text-brand-blue shrink-0" />
                      <span className="truncate">{proj.contractor}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-auto">
                  <h4 className="text-[9px] md:text-[10px] uppercase tracking-widest text-brand-navy font-black mb-3 md:mb-4">Key Achievements</h4>
                  <div className="space-y-2 md:space-y-3">
                    {proj.highlights.map((highlight, index) => (
                      <div key={index} className="flex items-start gap-2 md:gap-3">
                        <CheckCircle2 size={16} className="text-brand-orange mt-0.5 shrink-0" />
                        <span className="text-xs md:text-sm text-gray-700">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* <div className="mt-10 pt-8 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-brand-navy font-bold text-xs uppercase tracking-widest">Explore Details</span>
                  <div className="w-10 h-10 rounded-full bg-brand-navy text-white flex items-center justify-center transform group-hover:translate-x-2 transition-transform duration-300">
                    <ArrowRight size={18} />
                  </div>
                </div> */}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Stats Section */}
    {/* <section className="py-24 bg-white border-y border-gray-100">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: 'Total Projects', value: '150+' },
            { label: 'SQ.FT Managed', value: '25M+' },
            { label: 'Clashes Resolved', value: '50k+' },
            { label: 'Precision Rate', value: '99.9%' },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-4xl font-black text-brand-navy mb-2">{stat.value}</div>
              <div className="text-xs uppercase tracking-widest text-brand-orange font-bold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section> */}
  </div>
);

export default Projects;

