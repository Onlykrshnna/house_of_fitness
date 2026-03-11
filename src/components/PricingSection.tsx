import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Monthly",
    price: "₹1,499",
    period: "/month",
    popular: false,
    features: ["Full Gym Access", "Basic Workout Guidance", "Locker Facility", "Open 6 AM - 10 PM"],
  },
  {
    name: "Half-Yearly",
    price: "₹6,999",
    period: "/6 months",
    popular: true,
    features: ["Full Gym Access", "Personal Trainer Support", "Diet Consultation", "Locker Facility", "Priority Booking", "Open 6 AM - 10 PM"],
  },
  {
    name: "Yearly",
    price: "₹11,999",
    period: "/year",
    popular: false,
    features: ["Full Gym Access", "Dedicated Personal Trainer", "Diet & Nutrition Plan", "Locker Facility", "Priority Booking", "Supplement Guidance", "Open 6 AM - 10 PM"],
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-heading text-sm tracking-[0.3em] uppercase mb-3">Membership</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold">
            Choose Your <span className="text-gradient-red">Plan</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative bg-card border rounded-xl p-8 flex flex-col ${
                plan.popular
                  ? "border-primary shadow-glow scale-105"
                  : "border-border hover:border-primary/30"
              } transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-red text-primary-foreground px-4 py-1 rounded-full text-xs font-heading uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <h3 className="font-heading text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="font-heading text-4xl font-bold text-gradient-red">{plan.price}</span>
                <span className="text-muted-foreground text-sm">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`text-center py-3 rounded-md font-heading text-sm font-semibold uppercase tracking-wider transition-all ${
                  plan.popular
                    ? "bg-gradient-red text-primary-foreground hover:opacity-90"
                    : "border border-border text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                Join Now
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
