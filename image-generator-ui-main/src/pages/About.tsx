import { motion } from "framer-motion";
import Lottie from "lottie-react";

import brainAnimation from "../assets/lottie/brain.json";
import imageAnimation from "../assets/lottie/image.json";
import sparklesAnimation from "../assets/lottie/sparkles.json";
import rocketAnimation from "../assets/lottie/rocket.json";

const About = () => {
  return (
    <div className="min-h-screen bg-background text-foreground pt-28 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            About SDXL Studio
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Powered by Stable Diffusion XL. Turn text into stunning,
            photorealistic AI images with speed, precision, and creativity.
          </p>
        </motion.div>

        {/* Mission Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 items-center mb-20"
        >
          <div>
            <h2 className="text-3xl font-semibold mb-4">
              Our Mission
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              SDXL Studio empowers creators, designers, and developers
              with next-generation AI tools that transform simple prompts
              into high-quality visual masterpieces.
              <br /><br />
              We believe creativity should be limitless — and AI
              should amplify imagination, not replace it.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-8 backdrop-blur-lg border border-border hover:border-primary/40 transition-all duration-300 hover:shadow-[0_0_40px_-10px_hsl(var(--primary)/0.4)]">
            <div className="w-20 h-20 mb-4">
              <Lottie animationData={brainAnimation} loop />
            </div>
            <h3 className="text-xl font-semibold mb-2">
              Powered by SDXL
            </h3>
            <p className="text-muted-foreground text-sm">
              Built on Stable Diffusion XL for ultra-detailed,
              high-resolution image generation across styles and
              creative domains.
            </p>
          </div>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            {
              icon: (
                <div className="w-16 h-16">
                  <Lottie animationData={imageAnimation} loop />
                </div>
              ),
              title: "Photorealistic Outputs",
              desc: "Generate ultra-detailed, high-quality AI images with impressive realism and clarity.",
            },
            {
              icon: (
                <div className="w-16 h-16">
                  <Lottie animationData={sparklesAnimation} loop />
                </div>
              ),
              title: "Creative Prompting",
              desc: "Experiment with advanced prompt engineering to unlock limitless artistic styles.",
            },
            {
              icon: (
                <div className="w-16 h-16">
                  <Lottie animationData={rocketAnimation} loop />
                </div>
              ),
              title: "Fast Generation",
              desc: "Optimized generation pipeline ensures quick results without sacrificing quality.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="group glass-card rounded-2xl p-8 backdrop-blur-lg
                         border border-border
                         hover:border-primary/40
                         hover:shadow-[0_0_40px_-10px_hsl(var(--primary)/0.4)]
                         transition-all duration-300"
            >
              <div className="transition-transform duration-300 group-hover:scale-110">
                {item.icon}
              </div>

              <h3 className="text-lg font-semibold mt-4 mb-2">
                {item.title}
              </h3>

              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Closing Statement */}
        <div className="text-center">
          <p className="text-muted-foreground max-w-2xl mx-auto">
            At SDXL Studio, we are redefining digital creativity.
            Join us and experience the future of AI-powered image generation.
          </p>
        </div>

      </div>
    </div>
  );
};

export default About;