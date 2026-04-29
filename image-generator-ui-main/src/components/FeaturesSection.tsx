import { motion } from "framer-motion";
import { Image, Target, Cpu, Zap } from "lucide-react";

const features = [
  {
    icon: Image,
    title: "High-Resolution Output",
    description: "Generate images up to 1024×1024 with exceptional detail and clarity, perfect for professional use.",
  },
  {
    icon: Target,
    title: "Prompt Accuracy",
    description: "Advanced CLIP-based understanding ensures your creative vision is translated with precision.",
  },
  {
    icon: Cpu,
    title: "GPU Acceleration",
    description: "Enterprise-grade A100 infrastructure delivers consistent, blazing-fast generation times.",
  },
  {
    icon: Zap,
    title: "Fast Generation",
    description: "From prompt to image in under 3 seconds. Iterate rapidly on your creative ideas.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const FeaturesSection = () => {
  return (
    <section id="features" className="relative section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold gradient-text mb-4">
            Built for Creators
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-xl mx-auto"
          >
            Every detail engineered for speed, quality, and creative freedom.
          </motion.p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={item}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="glass-card rounded-2xl p-6 group cursor-default relative overflow-hidden"
            >
              {/* subtle hover glow overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/10 to-secondary/10 pointer-events-none" />

              <motion.div
                whileHover={{ rotate: 8, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="w-12 h-12 rounded-xl glow-button flex items-center justify-center mb-5 group-hover:shadow-xl"
              >
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </motion.div>

              <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>

              <p className="text-base text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
