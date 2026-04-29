import { Sparkles } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-10 px-6 text-center">
    <div className="flex items-center justify-center gap-2 mb-3">
      <Sparkles className="w-4 h-4 text-primary" />
      <span className="font-display text-sm font-semibold gradient-text">SDXL Studio</span>
    </div>
    <p className="text-xs text-muted-foreground">
      © {new Date().getFullYear()} SDXL Studio. All rights reserved.
    </p>
  </footer>
);

export default Footer;
