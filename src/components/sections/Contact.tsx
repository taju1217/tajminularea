import { motion } from 'motion/react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 relative min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-6 md:px-12 relative z-10 w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          <motion.div 
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-8 leading-none">
              Let's <br/> <span className="text-gradient">Connect</span>
            </h2>
            <p className="text-white/60 text-lg mb-12 max-w-md">
              Whether you have a vision for a luxury web experience, premium branding, or need technical expertise, let's create something extraordinary.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 text-white/80 hover:text-[var(--color-neon-blue)] transition-colors w-fit interactive">
                <Mail className="w-5 h-5" />
                <span>tajminulislam05@gmail.com</span>
              </div>
              <div className="flex items-center gap-4 text-white/80 hover:text-[var(--color-neon-blue)] transition-colors w-fit interactive">
                <Phone className="w-5 h-5" />
                <span>Available for freelance</span>
              </div>
              <div className="flex items-center gap-4 text-white/80 hover:text-[var(--color-neon-blue)] transition-colors w-fit interactive">
                <MapPin className="w-5 h-5" />
                <span>Global / Remote</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="lg:col-span-3 glass-panel rounded-3xl p-8 md:p-12 relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Glowing orb behind form */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-neon-blue)]/10 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center space-y-6">
              <h3 className="text-3xl font-display font-medium text-white">Ready to start?</h3>
              <p className="text-white/60 max-w-sm leading-relaxed">
                Please fill out the project inquiry form with details about your vision, and I will get back to you as soon as possible.
              </p>
              
              <a 
                href="https://forms.gle/r4v415GSLVTBzR8v8"
                target="_blank"
                rel="noopener noreferrer"
                className="interactive group w-full bg-[var(--color-neon-blue)] text-white font-bold uppercase tracking-widest py-5 rounded-xl flex items-center justify-center gap-4 hover:bg-blue-400 transition-all duration-300"
              >
                Fill Out Inquiry Form
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </a>

              <div className="pt-4 border-t border-white/10 w-full mt-4">
                <p className="text-white/40 text-sm">
                  Prefer email? <a href="mailto:tajminulislam05@gmail.com?subject=Hello Tajminul!&body=Hi Tajminul,%0D%0A%0D%0AI would love to discuss my project vision with you.%0D%0A" className="text-white hover:text-[var(--color-neon-blue)] underline interactive">Send a direct message</a>
                </p>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
