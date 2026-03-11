import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PhoneCall, X } from "lucide-react";
import { toast } from "sonner";

const CallbackPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", time: "Morning (9-12)" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Please fill in your name and phone number.");
      return;
    }
    toast.success("Our trainer will call you within 10 minutes!");
    setForm({ name: "", phone: "", time: "Morning (9-12)" });
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed right-6 bottom-24 z-40 bg-gradient-red text-primary-foreground p-4 rounded-full shadow-glow pulse-glow hover:scale-110 transition-transform flex items-center gap-2"
        aria-label="Request a callback"
      >
        <PhoneCall className="w-5 h-5" />
        <span className="hidden md:inline font-heading text-sm font-semibold uppercase tracking-wider pr-1">Callback</span>
      </button>

      {/* Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/60 backdrop-blur-sm z-50"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-card border-l border-border z-50 p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-heading text-2xl font-bold">Request a <span className="text-gradient-red">Callback</span></h3>
                <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5 flex-1">
                <div>
                  <label className="block text-sm font-medium mb-2">Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    maxLength={100}
                    className="w-full bg-secondary border border-border rounded-md px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    maxLength={15}
                    className="w-full bg-secondary border border-border rounded-md px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                    placeholder="Your Phone Number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Best Time to Call</label>
                  <select
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full bg-secondary border border-border rounded-md px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                  >
                    <option>Morning (9-12)</option>
                    <option>Afternoon (12-4)</option>
                    <option>Evening (4-8)</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-red text-primary-foreground py-4 rounded-md font-heading text-base font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity shadow-glow"
                >
                  Request Callback
                </button>
              </form>

              <p className="text-muted-foreground text-xs text-center mt-6">Our trainer will call you within 10 minutes.</p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default CallbackPanel;
