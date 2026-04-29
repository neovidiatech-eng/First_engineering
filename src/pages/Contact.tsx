import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactSchema, type ContactFormValues } from '../lib/schema';

const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    // Simulate API call
    console.log('Form submitted:', data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    reset();
  };

  return (
  <div className="pt-20">
    <section className="bg-brand-navy py-24 text-white relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-blue/10 blur-[120px] rounded-full pointer-events-none transform translate-x-1/2 -translate-y-1/4"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-brand-orange/10 blur-[100px] rounded-full pointer-events-none transform -translate-x-1/2 translate-y-1/4"></div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Intro & Info */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-brand-orange uppercase tracking-[0.2em] font-bold text-sm mb-6 flex items-center gap-2">
                <span className="w-8 h-px bg-brand-orange"></span> Connect With Us
              </h2>
              <h1 className="text-5xl md:text-6xl font-extrabold mb-8 leading-tight text-brand-orange">
                Let's Discuss Your <span className="text-brand-blue">Next Project</span>
              </h1>
              <p className="text-lg text-gray-400 mb-12 leading-relaxed">
                Partner with First Engineering Services FZE to bring precision, efficiency, and cutting-edge BIM solutions to your developments.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-6 mb-16"
            >
              {[
                { value: '24/7', label: 'Client Support' },
                { value: '5+', label: 'Years Experience' },
                { value: '15+', label: 'Projects Delivered' },
                { value: '3', label: 'Countries Active' }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
                  <div className="text-3xl font-black text-brand-orange mb-1">{stat.value}</div>
                  <div className="text-xs uppercase tracking-widest text-gray-400 font-bold">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-8"
            >
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest mb-1">Office</p>
                  <p className="text-lg font-bold">SRTIP, Block C, 124<br />Sharjah, UAE</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest mb-1">Phone</p>
                  <p className="text-lg font-bold">+971-569720678</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest mb-1">Email</p>
                  <p className="text-lg font-bold text-brand-blue">Ahmed.salem@First-es.com</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest mb-1">Hours</p>
                  <p className="text-lg font-bold">24/7 — Always Available for Our Clients</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-3 bg-white p-10 md:p-14 rounded-3xl shadow-2xl relative"
          >
            {/* Decorative element */}
            <div className="absolute top-0 right-10 w-20 h-2 bg-brand-orange rounded-b-lg"></div>

            <h3 className="text-3xl font-extrabold text-brand-navy mb-8">Send Us a Message</h3>
            
            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
              {isSubmitSuccessful && (
                <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-sm font-medium">
                  Thank you! Your message has been sent successfully. We'll be in touch soon.
                </div>
              )}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-extrabold text-gray-500 uppercase tracking-widest pl-1">First Name</label>
                  <input 
                    type="text" 
                    placeholder="John" 
                    {...register('firstName')}
                    className={`w-full px-5 py-4 bg-gray-50 text-brand-navy rounded-xl border ${errors.firstName ? 'border-red-500' : 'border-gray-200'} focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all font-medium outline-none placeholder:text-gray-400`} 
                  />
                  {errors.firstName && <p className="text-red-500 text-xs mt-1 pl-1">{errors.firstName.message}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-extrabold text-gray-500 uppercase tracking-widest pl-1">Last Name</label>
                  <input 
                    type="text" 
                    placeholder="Smith" 
                    {...register('lastName')}
                    className={`w-full px-5 py-4 bg-gray-50 text-brand-navy rounded-xl border ${errors.lastName ? 'border-red-500' : 'border-gray-200'} focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all font-medium outline-none placeholder:text-gray-400`} 
                  />
                  {errors.lastName && <p className="text-red-500 text-xs mt-1 pl-1">{errors.lastName.message}</p>}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-extrabold text-gray-500 uppercase tracking-widest pl-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="you@company.com" 
                    {...register('email')}
                    className={`w-full px-5 py-4 bg-gray-50 text-brand-navy rounded-xl border ${errors.email ? 'border-red-500' : 'border-gray-200'} focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all font-medium outline-none placeholder:text-gray-400`} 
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1 pl-1">{errors.email.message}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-extrabold text-gray-500 uppercase tracking-widest pl-1">Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="+971 ..." 
                    {...register('phone')}
                    className={`w-full px-5 py-4 bg-gray-50 text-brand-navy rounded-xl border ${errors.phone ? 'border-red-500' : 'border-gray-200'} focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all font-medium outline-none placeholder:text-gray-400`} 
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1 pl-1">{errors.phone.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-extrabold text-gray-500 uppercase tracking-widest pl-1">Service of Interest</label>
                <div className="relative">
                  <select 
                    {...register('service')}
                    defaultValue=""
                    className={`w-full px-5 py-4 bg-gray-50 text-brand-navy rounded-xl border ${errors.service ? 'border-red-500' : 'border-gray-200'} focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all font-medium outline-none appearance-none cursor-pointer`}
                  >
                    <option value="" disabled>Select a service...</option>
                    <option value="BIM Services (3D Modeling, LOD 300–500)">BIM Services (3D Modeling, LOD 300–500)</option>
                    <option value="Construction Documentation & Shop Drawings">Construction Documentation & Shop Drawings</option>
                    <option value="AR/VR Solutions">AR/VR Solutions</option>
                    <option value="AI Services & Analytics">AI Services & Analytics</option>
                    <option value="BIM Execution Planning">BIM Execution Planning</option>
                    <option value="Other / General Inquiry">Other / General Inquiry</option>
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L7 7L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
                {errors.service && <p className="text-red-500 text-xs mt-1 pl-1">{errors.service.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-extrabold text-gray-500 uppercase tracking-widest pl-1">Project Details</label>
                <textarea 
                  rows={5} 
                  placeholder="Tell us about your project..." 
                  {...register('message')}
                  className={`w-full px-5 py-4 bg-gray-50 text-brand-navy rounded-xl border ${errors.message ? 'border-red-500' : 'border-gray-200'} focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all font-medium outline-none placeholder:text-gray-400 resize-none`} 
                />
                {errors.message && <p className="text-red-500 text-xs mt-1 pl-1">{errors.message.message}</p>}
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full py-5 px-8 bg-brand-navy text-white text-lg font-bold rounded-xl hover:bg-brand-blue transition-colors flex items-center justify-center gap-3 group disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Submit Inquiry'}
                {!isSubmitting && <ArrowRight size={20} className="transform group-hover:translate-x-1 transition-transform" />}
              </button>
              
              <div className="flex items-center gap-2 justify-center text-gray-400 text-xs mt-4">
                <CheckCircle2 size={14} className="text-brand-orange" />
                We typically respond within 2-4 hours.
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Footer Banner */}
    <section className="bg-brand-blue py-8 border-t border-white/10">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-center md:text-left">
          <p className="text-white font-bold tracking-widest uppercase text-[10px] md:text-xs">FIRST ENGINEERING SERVICES FZE</p>
          <span className="hidden md:block text-brand-orange/50">•</span>
          <p className="text-white/80 font-medium text-xs md:text-sm">SRTIP, Block C, 124, Sharjah, UAE</p>
          <span className="hidden md:block text-brand-orange/50">•</span>
          <p className="text-white/80 font-medium text-xs md:text-sm">+971-569720678</p>
        </div>
      </div>
    </section>
  </div>
);
}

export default Contact;
