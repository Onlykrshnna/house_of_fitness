import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, TrendingDown, TrendingUp } from "lucide-react";

const transformations = [
  { name: "Rajesh K.", before: "92 kg", after: "74 kg", result: "Lost 18 kg in 6 months", story: "House Of Fitness gave me the discipline and support to completely transform my body. The trainers pushed me every day!" },
  { name: "Priya M.", before: "78 kg", after: "62 kg", result: "Lost 16 kg in 5 months", story: "The Zumba and cardio classes were life-changing. I feel more confident and energetic than ever." },
  { name: "Amit S.", before: "65 kg", after: "78 kg", result: "Gained 13 kg muscle", story: "Went from skinny to strong. The personal training program was exactly what I needed." },
  { name: "Sneha D.", before: "85 kg", after: "68 kg", result: "Lost 17 kg in 7 months", story: "The community and trainers kept me accountable. Best decision I ever made joining House Of Fitness!" },
];

const TransformationStories = () => {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const next = () => setCurrent((c) => (c + 1) % transformations.length);
  const prev = () => setCurrent((c) => (c - 1 + transformations.length) % transformations.length);

  const t = transformations[current];
  const isLoss = t.result.toLowerCase().includes("lost");

  return (
    <section className="py-24">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <p className="text-primary font-heading text-sm tracking-[0.3em] uppercase mb-3">Success Stories</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold">
            Real <span className="text-gradient-red">Transformations</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="bg-card border border-border rounded-xl p-8 md:p-10"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center font-heading font-bold text-primary text-xl">
                {t.name[0]}
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold">{t.name}</h3>
                <div className="flex items-center gap-2 text-sm">
                  {isLoss ? (
                    <TrendingDown className="w-4 h-4 text-primary" />
                  ) : (
                    <TrendingUp className="w-4 h-4 text-primary" />
                  )}
                  <span className="text-primary font-semibold">{t.result}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-secondary rounded-lg p-4 text-center">
                <p className="text-xs text-muted-foreground uppercase mb-1">Before</p>
                <p className="font-heading text-2xl font-bold">{t.before}</p>
              </div>
              <div className="flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-gradient-red flex items-center justify-center">
                  {isLoss ? <TrendingDown className="w-5 h-5 text-primary-foreground" /> : <TrendingUp className="w-5 h-5 text-primary-foreground" />}
                </div>
              </div>
              <div className="bg-secondary rounded-lg p-4 text-center">
                <p className="text-xs text-muted-foreground uppercase mb-1">After</p>
                <p className="font-heading text-2xl font-bold text-gradient-red">{t.after}</p>
              </div>
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed italic">"{t.story}"</p>
          </motion.div>

          <div className="flex items-center justify-center gap-4 mt-6">
            <button onClick={prev} className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all" aria-label="Previous story">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {transformations.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? "bg-primary w-6" : "bg-muted-foreground/30"}`}
                  aria-label={`Story ${i + 1}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all" aria-label="Next story">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransformationStories;
