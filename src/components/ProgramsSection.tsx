import { motion } from "framer-motion";
import gymEquipment from "@/assets/gym-equipment.jpg";
import gymCardio from "@/assets/gym-cardio.jpg";
import gymGroup from "@/assets/gym-group.jpg";
import heroGym from "@/assets/hero-gym.jpg";
import ctaBg from "@/assets/cta-bg.jpg";
import trainer1 from "@/assets/trainer-1.jpg";

const programs = [
  { title: "Strength Training", desc: "Build raw power with compound lifts and progressive overload.", image: gymEquipment },
  { title: "Weight Training", desc: "Sculpt your physique with targeted muscle-building routines.", image: ctaBg },
  { title: "Cardio Training", desc: "Boost endurance and burn fat with high-intensity cardio.", image: gymCardio },
  { title: "Personal Training", desc: "One-on-one coaching tailored to your unique goals.", image: trainer1 },
  { title: "Zumba Classes", desc: "Fun, energetic dance workouts for all fitness levels.", image: gymGroup },
  { title: "Athletic Training", desc: "Performance-focused training for sports and agility.", image: heroGym },
];

const ProgramsSection = () => {
  return (
    <section id="programs" className="py-24 bg-secondary/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-heading text-sm tracking-[0.3em] uppercase mb-3">Our Programs</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold">
            Train Your <span className="text-gradient-red">Way</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-xl overflow-hidden aspect-[4/3] cursor-pointer"
            >
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-heading text-xl font-bold mb-1">{p.title}</h3>
                <p className="text-muted-foreground text-sm">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
