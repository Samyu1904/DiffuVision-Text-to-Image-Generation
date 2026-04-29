import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Menu, X } from "lucide-react";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Link, useLocation, useNavigate } from "react-router-dom";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Generate", path: "/generate" },
  { name: "Gallery", path: "gallery" },
  { name: "Architecture", path: "/architecture" },
  { name: "About", path: "/about" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => setMobileOpen(false);

  const handleGalleryClick = () => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const section = document.getElementById("gallery");
        section?.scrollIntoView({ behavior: "smooth" });
      }, 200);
    } else {
      const section = document.getElementById("gallery");
      section?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 glass-strong"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg glow-button flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold gradient-text">
              SDXL Studio
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive =
                item.path !== "gallery" &&
                location.pathname === item.path;

              if (item.path === "gallery") {
                return (
                  <button
                    key={item.name}
                    onClick={handleGalleryClick}
                    className="relative text-base font-medium text-muted-foreground hover:text-foreground transition-colors duration-300 group"
                  >
                    {item.name}
                    <span className="absolute left-0 -bottom-1 h-[2px] bg-primary w-0 group-hover:w-full transition-all duration-300"></span>
                  </button>
                );
              }

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`relative text-base font-medium transition-colors duration-300 group
                    ${
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                >
                  {item.name}
                  <span
                    className={`absolute left-0 -bottom-1 h-[2px] bg-primary transition-all duration-300
                      ${
                        isActive
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }`}
                  ></span>
                </Link>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              to="/generate"
              className="glow-button inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-primary-foreground"
            >
              <Sparkles className="w-4 h-4" />
              Generate Images
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-foreground p-1 rounded-md hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="right"
          className="lg:hidden w-[min(280px,85vw)] max-w-[280px] p-0 overflow-hidden !bg-transparent !border-0 !shadow-none"
        >
          <div className="flex flex-col pt-14 pb-6 px-5 min-h-full w-full glass-strong rounded-l-xl border-l border-white/10">
            {navItems.map((item) =>
              item.path === "gallery" ? (
                <button
                  key={item.name}
                  onClick={() => {
                    handleGalleryClick();
                    closeMenu();
                  }}
                  className="py-3 text-base font-medium text-foreground/90 hover:text-foreground hover:bg-primary/10 transition-colors border-b border-white/5 last:border-0 text-left"
                >
                  {item.name}
                </button>
              ) : (
                <Link
                  key={item.name}
                  to={item.path}
                  className="py-3 text-base font-medium text-foreground/90 hover:text-foreground hover:bg-primary/10 transition-colors border-b border-white/5 last:border-0"
                  onClick={closeMenu}
                >
                  {item.name}
                </Link>
              )
            )}

            <Link
              to="/generate"
              className="glow-button mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-medium text-primary-foreground"
              onClick={closeMenu}
            >
              <Sparkles className="w-4 h-4" />
              Generate Images
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
};

export default Navbar;
