import { motion } from 'motion/react';

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
              BEYOND <br />
              <span className="text-gradient-electric">THE PIXELS</span>
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              With over 4 years of dedicated experience in the digital realm, I specialize in crafting 
              immersive 3D websites, robust frontend/backend architectures, and premium brand identities. 
              My approach blends aesthetic luxury with technical precision.
            </p>
            
            <div className="flex flex-wrap gap-4">
              {['Vibe Coding', 'Awwwards Winner', 'Full-stack', 'UI/UX'].map((tag) => (
                <span key={tag} className="px-4 py-2 rounded-full border border-white/10 text-sm tracking-wide text-white/80">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-4 h-full"
          >
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 flex flex-col justify-center items-center text-center aspect-square transition-transform hover:-translate-y-2">
              <span className="text-6xl md:text-8xl font-bold font-mono">04+</span>
              <span className="text-xs uppercase tracking-widest text-white/40 mt-4">Years Experience</span>
            </div>
            <div className="bg-blue-600/90 rounded-2xl p-8 flex flex-col justify-center items-center text-center aspect-square shadow-[0_0_40px_rgba(37,99,235,0.3)] transition-transform hover:-translate-y-2">
              <span className="text-6xl md:text-8xl font-bold font-mono">128</span>
              <span className="text-xs uppercase tracking-widest text-white/80 mt-4">Projects Delivered</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
