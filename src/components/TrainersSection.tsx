import { motion } from "framer-motion";
import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";
import trainer3 from "@/assets/trainer-3.jpg";

const trainers = [
  { name: "Rahul Sharma", cert: "ACE Certified", spec: "Strength & Conditioning", exp: "8+ Years", image: trainer1 },
  { name: "Priya Singh", cert: "ISSA Certified", spec: "Functional & Zumba", exp: "6+ Years", image: trainer2 },
  { name: "Vikram Kumar", cert: "NASM Certified", spec: "Weight Loss & Cardio", exp: "7+ Years", image: trainer3 },
];

const TrainersSection = () => {
  return (
    <section id="trainers" className="py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-heading text-sm tracking-[0.3em] uppercase mb-3">Our Team</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold">
            Meet Our <span className="text-gradient-red">Trainers</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card border border-border rounded-xl overflow-hidden group hover:border-primary/50 hover:shadow-glow transition-all duration-300"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl font-bold mb-1">{t.name}</h3>
                <p className="text-primary text-sm font-medium mb-3">{t.cert}</p>
                <div className="flex justify-between text-muted-foreground text-sm">
                  <span>{t.spec}</span>
                  <span>{t.exp}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainersSection;
