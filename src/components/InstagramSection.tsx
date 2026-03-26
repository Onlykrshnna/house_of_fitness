import { motion } from "framer-motion";
import { Instagram } from "lucide-react";

const InstagramSection = () => {
  return (
    <section className="py-24">
      <div className="container text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-heading text-sm tracking-[0.3em] uppercase mb-3">Social</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Join the House Of Fitness <span className="text-gradient-red">Community</span>
          </h2>
          <p className="text-muted-foreground text-sm max-w-lg mx-auto mb-10">
            Follow us on Instagram for workout tips, transformations, gym updates, and daily fitness motivation.
          </p>
        </motion.div>

        <motion.a
          href="https://instagram.com/houseoffitness_gr_noida"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-3 bg-gradient-red text-primary-foreground px-8 py-4 rounded-md font-heading text-base font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity shadow-glow"
        >
          <Instagram className="w-5 h-5" />
          Follow @houseoffitness_gr_noida
        </motion.a>
      </div>
    </section>
  );
};

export default InstagramSection;
