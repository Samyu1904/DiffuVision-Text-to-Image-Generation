import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";

const MotionLink = motion.create(Link);

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col overflow-hidden pt-16"
      style={{ minHeight: "100dvh" }}
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 mesh-gradient opacity-80" />
      </div>

      {/* Floating orbs */}
      <div className="orb orb-purple w-72 h-72 top-20 left-[10%] animate-float" />
      <div className="orb orb-blue w-56 h-56 bottom-32 right-[15%] animate-float-slow" />
      <div className="orb orb-warm w-40 h-40 top-1/3 right-[30%] animate-float-fast opacity-20" />

      {/* Content: centered, compact, one viewport, navbar offset via pt-16 */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center w-full max-w-[min(92rem,97vw)] mx-auto text-center px-6 md:px-16 py-4 box-border overflow-visible">
        <div className="w-full max-w-[min(88rem,94vw)] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Powered by badge */}
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full border border-border/50 bg-background/30 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
              <span className="text-sm text-muted-foreground">Powered by Stable Diffusion XL</span>
            </div>

            {/* Headline: exactly two lines — same typography for both */}
            <h1 className="font-display font-bold leading-[0.95] tracking-tight mb-3 w-full overflow-visible text-center">
              <span className="block text-4xl md:text-5xl lg:text-6xl whitespace-nowrap mb-1">
                <span className="text-foreground">Turn Text Into </span>
                <span className="gradient-text">Stunning</span>
              </span>
              <span className="block text-4xl md:text-5xl lg:text-6xl text-foreground">
                AI Images
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-5 leading-relaxed">
              Harness the power of SDXL to generate photorealistic, high-resolution images from simple text prompts. Fast, accurate, and endlessly creative.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-0">
              <MotionLink
                to="/generate"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="glow-button inline-flex items-center gap-2 px-8 py-4 rounded-xl text-lg font-semibold text-primary-foreground"
              >
                <Sparkles className="w-5 h-5" />
                Start Generating
                <ArrowRight className="w-4 h-4" />
              </MotionLink>

              <motion.a
                href="#architecture"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="ghost-button inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-medium"
              >
                See How It Works
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 grid grid-cols-3 gap-6 max-w-lg mx-auto"
          >
          {[
            { value: "1024²", label: "Max Resolution" },
            { value: "<3s", label: "Generation Time" },
            { value: "99.7%", label: "Uptime" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-2xl font-bold gradient-text">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
