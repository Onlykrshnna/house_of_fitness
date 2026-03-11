import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import ctaBg from "@/assets/cta-bg.jpg";

const CTASection = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <img src={ctaBg} alt="Fitness motivation" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/85" />
      </div>

      <div className="container relative z-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-4xl md:text-6xl font-bold mb-6"
        >
          Start Your Fitness
          <br />
          <span className="text-gradient-red">Journey Today</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground text-lg max-w-xl mx-auto mb-10"
        >
          Take the first step towards a stronger, healthier you. Join Hunkkyard Gym and transform your life.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#pricing"
            className="bg-gradient-red text-primary-foreground px-8 py-4 rounded-md font-heading text-base font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity shadow-glow flex items-center gap-2"
          >
            Join Now <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="https://wa.me/917303450400?text=Hi%20Hunkkyard%20Gym!%20I%20want%20to%20know%20more%20about%20membership."
            target="_blank"
            rel="noopener noreferrer"
            className="border border-border bg-secondary/50 text-foreground px-8 py-4 rounded-md font-heading text-base font-semibold uppercase tracking-wider hover:bg-secondary transition-colors flex items-center gap-2"
          >
            <MessageCircle className="w-5 h-5" /> WhatsApp Us
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
