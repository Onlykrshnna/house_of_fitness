import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { name: "Amit Verma", review: "Best gym in Dilshad Garden! Amazing trainers and clean environment. Highly recommended!", rating: 5 },
  { name: "Sneha Gupta", review: "Joined 3 months ago and already lost 8 kgs. The trainers are very supportive and motivating.", rating: 5 },
  { name: "Rohit Mehra", review: "World-class equipment at affordable prices. The community here is like a family!", rating: 5 },
  { name: "Pooja Yadav", review: "Zumba classes are amazing! Great energy, great music, and the best instructors.", rating: 5 },
  { name: "Karan Singh", review: "Personal training here changed my life. Lost 15 kgs in 6 months. Thank you Hunkkyard!", rating: 5 },
  { name: "Neha Sharma", review: "Very hygienic gym with excellent facilities. The best investment in my health!", rating: 5 },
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
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-all duration-300"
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
