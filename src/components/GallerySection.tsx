import { motion } from "framer-motion";
import heroGym from "@/assets/hero-gym.jpg";
import gymEquipment from "@/assets/gym-equipment.jpg";
import gymCardio from "@/assets/gym-cardio.jpg";
import gymGroup from "@/assets/gym-group.jpg";
import ctaBg from "@/assets/cta-bg.jpg";
import trainer1 from "@/assets/trainer-1.jpg";

const images = [
  { src: heroGym, alt: "Gym Interior", span: "col-span-2 row-span-2" },
  { src: gymEquipment, alt: "Weight Training Area", span: "" },
  { src: gymCardio, alt: "Cardio Zone", span: "" },
  { src: gymGroup, alt: "Group Classes", span: "col-span-2" },
  { src: ctaBg, alt: "Training Session", span: "" },
  { src: trainer1, alt: "Personal Training", span: "" },
];

const GallerySection = () => {
  return (
    <section id="gallery" className="py-24 bg-secondary/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-heading text-sm tracking-[0.3em] uppercase mb-3">Gallery</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold">
            Inside <span className="text-gradient-red">Hunkkyard</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[220px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`${img.span} rounded-xl overflow-hidden group cursor-pointer`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
