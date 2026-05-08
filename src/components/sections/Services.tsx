import { motion } from 'motion/react';
import { Monitor, Code, Palette, Smartphone, Sparkles, Layers } from 'lucide-react';

const services = [
  { title: '3D Website Design', icon: <Monitor size={32} />, desc: 'Interactive WebGL and Three.js experiences that captivate users.' },
  { title: 'Frontend & Backend', icon: <Code size={32} />, desc: 'Full-stack development using modern frameworks and scalable architectures.' },
  { title: 'Vibe Coding', icon: <Sparkles size={32} />, desc: 'Setting the perfect digital mood with animations, micro-interactions, and aesthetics.' },
  { title: 'UI/UX Design', icon: <Smartphone size={32} />, desc: 'Cinematic, intuitive, and user-centric interfaces crafted for conversion.' },
  { title: 'Brand Identity', icon: <Palette size={32} />, desc: 'Premium logo design and complete branding solutions for modern businesses.' },
  { title: 'Merch & T-Shirt', icon: <Layers size={32} />, desc: 'High-end apparel graphics and merchandise design.' },
];

export function Services() {
  return (
    <section id="services" className="py-24 relative bg-black/50 border-y border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 md:flex md:items-end justify-between">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[var(--color-neon-blue)] tracking-widest uppercase text-sm mb-2 block">Capabilities</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold">DIGITAL SERVICES</h2>
          </motion.div>
          
          <motion.p 
            className="text-white/50 max-w-sm mt-4 md:mt-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            End-to-end creative solutions from concept to deployment.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel p-8 rounded-2xl group hover:-translate-y-2 transition-transform duration-500 interactive"
            >
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 text-white group-hover:bg-white group-hover:text-black transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-sm text-white/60 leading-relaxed group-hover:text-white/80 transition-colors">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
