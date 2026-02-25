import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <img src={logo} alt="CyberOrbit 365" className="h-12 w-auto mb-4" />
            <p className="text-muted-foreground text-sm leading-relaxed">
              Your trusted partner in cybersecurity and IT solutions, protecting your digital future 365 days a year.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-display font-semibold mb-4 text-foreground">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[
                { path: "/services", label: "Services" },
                { path: "/about", label: "About Us" },
                { path: "/workshops", label: "Workshops" },
                { path: "/demo", label: "Demo Session" },
              ].map((link) => (
                <Link key={link.path} to={link.path} className="text-sm text-muted-foreground hover:text-accent transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-display font-semibold mb-4 text-foreground">Get In Touch</h4>
            <div className="flex flex-col gap-2">
              <Link to="/inquiries" className="text-sm text-muted-foreground hover:text-accent transition-colors">Inquiries</Link>
              <Link to="/appointments" className="text-sm text-muted-foreground hover:text-accent transition-colors">Book Appointment</Link>
              <Link to="/workshops" className="text-sm text-muted-foreground hover:text-accent transition-colors">Book Workshop</Link>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-display font-semibold mb-4 text-foreground">Contact</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail size={14} className="text-accent" />
                <span>info@cyberorbit365.com</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone size={14} className="text-accent" />
                <span>+1 (555) 365-0000</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin size={14} className="text-accent" />
                <span>Worldwide Operations</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} CyberOrbit 365. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
