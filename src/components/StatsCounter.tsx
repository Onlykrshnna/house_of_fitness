import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Users, Dumbbell, Award, Star } from "lucide-react";

const stats = [
  { icon: Star, value: 4, suffix: ".8", label: "Star Rating" },
  { icon: Users, value: 432, suffix: "+", label: "Google Reviews" },
  { icon: Award, value: 19, suffix: "x7", label: "Hours Open" },
  { icon: Dumbbell, value: 2200, suffix: "+", label: "IG Followers" },
];

const Counter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const StatsCounter = () => {
  return (
    <section className="relative z-10 -mt-20">
      <div className="container">
        <div className="bg-card/60 backdrop-blur-md border border-border rounded-xl p-8 md:p-12 shadow-card">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-1">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-muted-foreground text-sm uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
