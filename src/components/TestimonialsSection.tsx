import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { name: "Rahul S.", review: "Lovely place, lovely atmosphere, knowledgeable staff/trainers.", rating: 5 },
  { name: "Priya M.", review: "The equipment is well maintained, and the overall vibe is very motivating.", rating: 5 },
  { name: "Aman K.", review: "Supportive staff with good environment and decent crowd.", rating: 5 },
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-heading text-sm tracking-[0.3em] uppercase mb-3">Testimonials</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold">
            What Members <span className="text-gradient-red">Say</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card/60 backdrop-blur-md border border-border rounded-xl p-6 hover:border-primary/50 hover:shadow-glow hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">"{r.review}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-heading font-bold text-primary text-sm">
                  {r.name[0]}
                </div>
                <span className="font-heading font-semibold text-sm">{r.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
