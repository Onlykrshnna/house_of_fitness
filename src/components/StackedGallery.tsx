import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import heroGym from "@/assets/hero-gym.jpg";
import gymEquipment from "@/assets/gym-equipment.jpg";
import gymCardio from "@/assets/gym-cardio.jpg";
import gymGroup from "@/assets/gym-group.jpg";
import ctaBg from "@/assets/cta-bg.jpg";
import trainer1 from "@/assets/trainer-1.jpg";

const images = [
  { src: heroGym, alt: "House Of Fitness Gym Interior" },
  { src: gymEquipment, alt: "Weight Training Area" },
  { src: gymCardio, alt: "Cardio Zone" },
  { src: gymGroup, alt: "Group Fitness Classes" },
  { src: ctaBg, alt: "Training Session" },
  { src: trainer1, alt: "Personal Training" },
];

const StackedGallery = () => {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const next = () => setCurrent((c) => (c + 1) % images.length);
  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);

  const getCardStyle = (index: number) => {
    const diff = (index - current + images.length) % images.length;
    if (diff === 0) return { x: 0, scale: 1, rotate: 0, zIndex: 10, opacity: 1 };
    if (diff === 1) return { x: 60, scale: 0.92, rotate: 3, zIndex: 9, opacity: 0.7 };
    if (diff === 2) return { x: 110, scale: 0.84, rotate: 5, zIndex: 8, opacity: 0.4 };
    if (diff === images.length - 1) return { x: -60, scale: 0.92, rotate: -3, zIndex: 9, opacity: 0.7 };
    if (diff === images.length - 2) return { x: -110, scale: 0.84, rotate: -5, zIndex: 8, opacity: 0.4 };
    return { x: 0, scale: 0.7, rotate: 0, zIndex: 1, opacity: 0 };
  };

  return (
    <section id="gallery" className="py-24 bg-secondary/30 overflow-hidden">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <p className="text-primary font-heading text-sm tracking-[0.3em] uppercase mb-3">Gallery</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold">
            Inside <span className="text-gradient-red">House Of Fitness</span>
          </h2>
        </motion.div>

        <div className="relative flex items-center justify-center h-[350px] md:h-[450px]">
          {images.map((img, i) => {
            const style = getCardStyle(i);
            return (
              <motion.div
                key={i}
                animate={{
                  x: style.x,
                  scale: style.scale,
                  rotate: style.rotate,
                  zIndex: style.zIndex,
                  opacity: style.opacity,
                }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
                className="absolute w-[280px] md:w-[500px] h-[300px] md:h-[400px] rounded-xl overflow-hidden shadow-card cursor-pointer border border-border"
                style={{ zIndex: style.zIndex }}
                onClick={() => setCurrent(i)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </motion.div>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prev}
            className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-muted-foreground text-sm font-heading">
            {current + 1} / {images.length}
          </span>
          <button
            onClick={next}
            className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default StackedGallery;
