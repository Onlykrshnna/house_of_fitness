import { useSearchParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, PhoneCall, CalendarCheck, MessageCircle, Play } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const getBMICategory = (bmi: number) => {
  if (bmi < 18.5) return { label: "Underweight", color: "hsl(200, 80%, 50%)", suggestion: "You may benefit from strength training and a protein-rich diet to build healthy muscle mass. Our trainers at House Of Fitness can create a personalized weight gain plan for you." };
  if (bmi < 25) return { label: "Normal", color: "hsl(120, 60%, 45%)", suggestion: "Great job! You're in a healthy BMI range. Maintain your fitness with a balanced mix of strength training, cardio, and Zumba classes at House Of Fitness." };
  if (bmi < 30) return { label: "Overweight", color: "hsl(40, 90%, 50%)", suggestion: "Combining cardio and strength training can help you reach a healthier weight. Our certified trainers at House Of Fitness will design a fat-burning program tailored to your needs." };
  return { label: "Obese", color: "hsl(0, 80%, 50%)", suggestion: "A structured fitness program with guided nutrition can make a huge difference. Start with personal training at House Of Fitness — our trainers specialize in safe, effective weight loss." };
};

const BMIResultPage = () => {
  const [params] = useSearchParams();
  const bmi = parseFloat(params.get("bmi") || "0");
  const category = getBMICategory(bmi);

  // Gauge angle: BMI 10-40 maps to -90deg to 90deg
  const gaugeAngle = Math.max(-90, Math.min(90, ((bmi - 10) / 30) * 180 - 90));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-28 pb-16">
        <div className="container max-w-2xl">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 text-sm">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border rounded-xl p-8 md:p-10 text-center"
          >
            <h1 className="font-heading text-3xl md:text-4xl font-bold mb-2">Your BMI Result</h1>
            <p className="text-muted-foreground text-sm mb-8">Body Mass Index Assessment</p>

            {/* BMI Gauge */}
            <div className="relative w-56 h-28 mx-auto mb-8 overflow-hidden">
              {/* Gauge background */}
              <div className="absolute bottom-0 left-0 right-0 h-28 w-56">
                <svg viewBox="0 0 200 100" className="w-full h-full">
                  <path d="M 10 100 A 90 90 0 0 1 190 100" fill="none" stroke="hsl(var(--border))" strokeWidth="12" strokeLinecap="round" />
                  <path d="M 10 100 A 90 90 0 0 1 55 25" fill="none" stroke="hsl(200, 80%, 50%)" strokeWidth="12" strokeLinecap="round" />
                  <path d="M 55 25 A 90 90 0 0 1 100 10" fill="none" stroke="hsl(120, 60%, 45%)" strokeWidth="12" strokeLinecap="round" />
                  <path d="M 100 10 A 90 90 0 0 1 145 25" fill="none" stroke="hsl(40, 90%, 50%)" strokeWidth="12" strokeLinecap="round" />
                  <path d="M 145 25 A 90 90 0 0 1 190 100" fill="none" stroke="hsl(0, 80%, 50%)" strokeWidth="12" strokeLinecap="round" />
                </svg>
                {/* Needle */}
                <motion.div
                  initial={{ rotate: -90 }}
                  animate={{ rotate: gaugeAngle }}
                  transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.3 }}
                  className="absolute bottom-0 left-1/2 origin-bottom"
                  style={{ width: 4, height: 80, marginLeft: -2 }}
                >
                  <div className="w-1 h-full bg-foreground rounded-full mx-auto" />
                </motion.div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-foreground" />
              </div>
            </div>

            {/* Score */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="font-heading text-6xl font-bold mb-2" style={{ color: category.color }}>
                {bmi.toFixed(1)}
              </div>
              <div
                className="inline-block px-4 py-1.5 rounded-full text-sm font-heading font-semibold uppercase tracking-wider mb-6"
                style={{ backgroundColor: category.color + "20", color: category.color }}
              >
                {category.label}
              </div>
            </motion.div>

            <p className="text-muted-foreground text-sm leading-relaxed max-w-md mx-auto mb-4">
              {category.suggestion}
            </p>

            {/* BMI Scale */}
            <div className="grid grid-cols-4 gap-1 text-xs text-muted-foreground mt-8 mb-2">
              <div className="text-center">
                <div className="h-2 rounded-full mb-1" style={{ backgroundColor: "hsl(200, 80%, 50%)" }} />
                <span>&lt; 18.5</span>
                <br /><span className="text-[10px]">Underweight</span>
              </div>
              <div className="text-center">
                <div className="h-2 rounded-full mb-1" style={{ backgroundColor: "hsl(120, 60%, 45%)" }} />
                <span>18.5 - 24.9</span>
                <br /><span className="text-[10px]">Normal</span>
              </div>
              <div className="text-center">
                <div className="h-2 rounded-full mb-1" style={{ backgroundColor: "hsl(40, 90%, 50%)" }} />
                <span>25 - 29.9</span>
                <br /><span className="text-[10px]">Overweight</span>
              </div>
              <div className="text-center">
                <div className="h-2 rounded-full mb-1" style={{ backgroundColor: "hsl(0, 80%, 50%)" }} />
                <span>30+</span>
                <br /><span className="text-[10px]">Obese</span>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-10 bg-card border border-border rounded-xl p-8 text-center"
          >
            <h2 className="font-heading text-2xl md:text-3xl font-bold mb-3">
              Start Your Fitness Journey at <span className="text-gradient-red">House Of Fitness</span>
            </h2>
            <p className="text-muted-foreground text-sm mb-8">Our expert trainers will create a personalized plan based on your BMI and fitness goals.</p>

            <div className="grid grid-cols-2 gap-3">
              <a href="tel:+917303450400" className="bg-gradient-red text-primary-foreground py-3 rounded-md font-heading text-sm font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity shadow-glow flex items-center justify-center gap-2">
                <Play className="w-4 h-4" /> Join Now
              </a>
              <Link to="/#contact" className="border border-border text-foreground py-3 rounded-md font-heading text-sm font-semibold uppercase tracking-wider hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2">
                <CalendarCheck className="w-4 h-4" /> Free Trial
              </Link>
              <Link to="/#contact" className="border border-border text-foreground py-3 rounded-md font-heading text-sm font-semibold uppercase tracking-wider hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2">
                <PhoneCall className="w-4 h-4" /> Callback
              </Link>
              <a
                href="https://wa.me/917290910202?text=Hi%20House%20Of%20Fitness!%20I%20just%20checked%20my%20BMI%20and%20want%20to%20start%20training."
                target="_blank"
                rel="noopener noreferrer"
                className="border border-border text-foreground py-3 rounded-md font-heading text-sm font-semibold uppercase tracking-wider hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default BMIResultPage;
