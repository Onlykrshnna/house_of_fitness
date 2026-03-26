import { MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4">
              HOUSE OF<span className="text-gradient-red">FITNESS</span>
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Greater Noida's most motivating fitness community with expert trainers, modern equipment, and premium facilities.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "About", "Programs", "Trainers", "Gallery", "Pricing", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-muted-foreground text-sm hover:text-primary transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-bold mb-4">Contact Info</h4>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>2nd Floor, Prasandi Market, Gamma 1, Greater Noida, 201310</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <a href="tel:07290910202" className="hover:text-primary transition-colors">072909 10202</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <span>IG: @houseoffitness_gr_noida</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6 text-center text-muted-foreground text-xs">
          © {new Date().getFullYear()} House Of Fitness. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
