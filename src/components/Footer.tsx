import { Shield } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-foreground text-background">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">Vexa</span>
          </div>
          
          <div className="flex flex-wrap gap-8 text-sm opacity-80">
            <a href="#" className="hover:opacity-100 transition-opacity">Privacy</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Terms</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Support</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Contact</a>
          </div>
          
          <p className="text-sm opacity-60">
            © 2026 Vexa. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
