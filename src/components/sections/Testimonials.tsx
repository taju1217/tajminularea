import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const reviews = [
  {
    text: "Tajminul completely transformed our brand's digital presence. The 3D interactions are flawlessly executed and the codebase is pristine.",
    client: "Sarah Jenkins",
    role: "CEO, TechFlow",
  },
  {
    text: "An absolute visionary. Brought our vague ideas to life with a cinematic website that feels like a premium app.",
    client: "Marcus Chen",
    role: "Creative Director, Studio X",
  }
];

export function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden bg-white/5 border-y border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-wide mb-6">Client <br/> Perspectives</h2>
            <p className="text-white/50 max-w-sm">Collaborations with forward-thinking brands and visionary founders.</p>
          </motion.div>

          <div className="space-y-6">
            {reviews.map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="glass-panel p-8 md:p-10 rounded-2xl relative"
              >
                <Quote className="absolute top-8 left-8 text-white/10 w-16 h-16" />
                <p className="text-lg md:text-xl leading-relaxed relative z-10 font-light italic mb-8">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-neon-blue)] to-[var(--color-soft-purple)]"></div>
                  <div>
                    <h4 className="font-bold uppercase tracking-wider text-sm">{review.client}</h4>
                    <span className="text-xs text-white/50">{review.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
