import { motion } from "framer-motion";
import { Dumbbell, ShieldCheck, Sparkles, Heart, Star } from "lucide-react";

const features = [
  { icon: Dumbbell, title: "Clean & Spacious", desc: "Sanitized environment with premium facilities maintained daily." },
  { icon: ShieldCheck, title: "Expert Trainers", desc: "Supportive trainers with professional certifications to guide your journey." },
  { icon: Heart, title: "Group Classes", desc: "GX Classes, Zumba, and Yoga sessions for all fitness levels." },
  { icon: Sparkles, title: "Premium Amenities", desc: "Steam, sauna, valet parking, and a dedicated workout app." },
  { icon: Star, title: "Safe Atmosphere", desc: "Friendly and safe environment for both beginners and advanced members." },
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
            Why Choose <span className="text-gradient-red">House Of Fitness</span>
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
              className="bg-card/60 backdrop-blur-md border border-border rounded-xl p-8 hover:border-primary/50 hover:shadow-glow hover:-translate-y-1 transition-all duration-300 group"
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
