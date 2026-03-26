import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/917290910202?text=Hi%20House%20Of%20Fitness!%20I%20want%20to%20know%20more%20about%20membership."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed left-6 bottom-6 z-40 bg-[hsl(142,70%,45%)] text-primary-foreground p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
};

export default WhatsAppButton;
