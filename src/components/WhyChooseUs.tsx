import { motion } from "framer-motion";
import { Dumbbell, ShieldCheck, Sparkles, Heart, Star } from "lucide-react";

const features = [
  { icon: Dumbbell, title: "Modern Equipment", desc: "State-of-the-art machines and free weights for every workout style." },
  { icon: ShieldCheck, title: "Certified Trainers", desc: "Expert trainers with professional certifications to guide your journey." },
  { icon: Sparkles, title: "Clean & Hygienic", desc: "Sanitized environment with premium facilities maintained daily." },
  { icon: Heart, title: "Supportive Community", desc: "A motivating fitness family that pushes you to achieve your goals." },
  { icon: Star, title: "5-Star Rated Gym", desc: "Rated 5.0 on Google with 90+ glowing reviews from happy members." },
];

const WhyChooseUs = () => {
  return (
    <section id="about" className="py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-heading text-sm tracking-[0.3em] uppercase mb-3">Why Us</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold">
            Why Choose <span className="text-gradient-red">Hunkkyard</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 hover:shadow-glow hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <f.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
