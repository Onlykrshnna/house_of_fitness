// Use the provided image as the new hero background
import { motion } from "framer-motion";
import { Play, PhoneCall, CalendarCheck } from "lucide-react";
import heroImg from "../assets/hero-gym.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroImg} alt="House Of Fitness Gym" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      <div className="container relative z-10 text-center pt-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-primary font-heading text-lg md:text-xl tracking-[0.3em] uppercase mb-4"
        >
          One of the top-rated gyms in Greater Noida
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6"
        >
          Transform Your Body.
          <br />
          <span className="text-gradient-red">at House Of Fitness</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          Join Greater Noida's most motivating fitness community with expert trainers, advanced machines, and a safe atmosphere for everyone.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#pricing"
            className="bg-gradient-red text-primary-foreground px-8 py-4 rounded-md font-heading text-base font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity shadow-glow flex items-center gap-2"
          >
            <Play className="w-5 h-5" /> Join Now
          </a>
          <a
            href="#contact"
            className="border border-border bg-secondary/50 text-foreground px-8 py-4 rounded-md font-heading text-base font-semibold uppercase tracking-wider hover:bg-secondary transition-colors flex items-center gap-2"
          >
            <CalendarCheck className="w-5 h-5" /> Book Free Trial
          </a>
          <a
            href="tel:07290910202"
            className="border border-primary/30 text-primary px-8 py-4 rounded-md font-heading text-base font-semibold uppercase tracking-wider hover:bg-primary/10 transition-colors flex items-center gap-2"
          >
            <PhoneCall className="w-5 h-5" /> Call Now
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
