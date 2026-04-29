import { motion } from "framer-motion";
import { PenLine, SlidersHorizontal, ImageDown } from "lucide-react";

const steps = [
  {
    icon: PenLine,
    step: "01",
    title: "Enter Your Prompt",
    description: "Describe the image you envision. Be as detailed or abstract as you like.",
  },
  {
    icon: SlidersHorizontal,
    step: "02",
    title: "Choose Style & Resolution",
    description: "Select from cinematic, anime, photorealistic, and more. Pick your output size.",
  },
  {
    icon: ImageDown,
    step: "03",
    title: "Generate & Download",
    description: "Hit generate and watch SDXL create your image in seconds. Download in full quality.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="architecture" className="relative section-padding overflow-hidden">
      {/* Subtle orb */}
      <div className="orb orb-purple w-96 h-96 -left-48 top-1/2 -translate-y-1/2 opacity-20 animate-float-slow" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold gradient-text mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Three simple steps from idea to stunning image.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-px step-connector" />

          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative text-center"
            >
              {/* Step number ring */}
              <div className="relative mx-auto w-16 h-16 rounded-full glass-card flex items-center justify-center mb-6 z-10">
                <s.icon className="w-7 h-7 text-primary" />
              </div>
              <span className="text-xs font-mono text-primary tracking-widest">{s.step}</span>
              <h3 className="font-display text-xl font-semibold text-foreground mt-2 mb-2">{s.title}</h3>
              <p className="text-base text-muted-foreground leading-relaxed max-w-xs mx-auto">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
