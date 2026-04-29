import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const MotionLink = motion.create(Link);

const CTASection = () => {
  return (
    <section id="generate" className="relative section-padding">
      <div className="relative max-w-3xl mx-auto">
        {/* Glow behind card */}
        <div className="absolute inset-0 -m-8 rounded-3xl bg-primary/10 blur-3xl animate-pulse-glow" />

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative glass-card rounded-3xl p-10 md:p-16 text-center"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold gradient-text mb-4">
            Ready to Create?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
            Join thousands of creators generating stunning AI images every day. No credit card required.
          </p>
          <MotionLink
            to="/generate"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="glow-button inline-flex items-center gap-3 px-10 py-4 rounded-xl text-lg font-semibold text-primary-foreground"
          >
            <Sparkles className="w-5 h-5" />
            Start Generating
            <ArrowRight className="w-5 h-5" />
          </MotionLink>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
