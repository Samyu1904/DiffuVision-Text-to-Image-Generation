import { motion } from "framer-motion";
import { Sparkles, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const sections = [
  {
    title: "1. Text Conditioning (CLIP Encoder)",
    description:
      "User prompt is encoded into semantic embeddings using a frozen CLIP text encoder. These embeddings capture contextual meaning and guide the denoising U-Net via cross-attention mechanisms, ensuring strong alignment between textual intent and visual output.",
    image: "/architecture/arch1.png",
  },
  {
    title: "2. Forward Diffusion Process",
    description:
      "During training, Gaussian noise is gradually added to images over multiple timesteps. This controlled corruption process enables the model to learn how structured image data transitions into pure noise, forming the mathematical foundation for reverse generation.",
    image: "/architecture/arch2.png",
  },
  {
    title: "3. Reverse Diffusion (Denoising)",
    description:
      "Generation begins from random Gaussian noise. A trained U-Net predicts and removes noise step-by-step, progressively reconstructing meaningful structures until a coherent image representation is formed.",
    image: "/architecture/arch3.png",
  },
  {
    title: "4. Latent Space Representation",
    description:
      "SDXL operates in compressed latent space instead of raw pixel space. A Variational Autoencoder (VAE) encodes images into lower-dimensional representations, significantly improving computational efficiency while preserving semantic information.",
    image: "/architecture/arch4.png",
  },
  {
    title: "5. Text-Conditioned U-Net",
    description:
      "The U-Net architecture consists of encoder-decoder blocks with skip connections. Cross-attention layers inject prompt embeddings at multiple stages, enabling fine-grained control over spatial and semantic details during denoising.",
    image: "/architecture/arch5.png",
  },
  {
    title: "6. Current Model Architecture",
    description:
      "The SDXL Base model generates global composition, structure, lighting, and layout. It focuses on capturing macro-level features before detailed refinement occurs in later stages.",
    image: "/architecture/arch6.png",
  },
  {
    title: "7. Refiner Model Enhancement",
    description:
      "The Refiner model operates during later denoising steps to enhance fine textures, edges, shadows, and realism. It improves micro-details and visual fidelity for high-resolution output.",
    image: "/architecture/arch7.png",
  },
  {
    title: "8. VAE Decoder Output",
    description:
      "After denoising completes in latent space, the VAE decoder reconstructs the latent representation into a full-resolution image (e.g., 1024×1024). The final output is a coherent, high-quality image aligned with the original prompt.",
    image: "/architecture/arch8.png",
  },
];

const Architecture = () => {
  return (
    <div className="min-h-screen mesh-gradient relative overflow-hidden">

      {/* Top Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 glass-strong">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg glow-button flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold gradient-text">
              SDXL Studio
            </span>
          </Link>

          <Link
            to="/"
            className="ghost-button inline-flex items-center gap-2 px-4 py-2 rounded-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-28 pb-20 space-y-20">

        <h1 className="text-5xl font-bold gradient-text text-center">
          System Architecture
        </h1>

        {sections.map((section, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8"
          >
            <h2 className="text-2xl font-semibold gradient-text-warm mb-4">
              {section.title}
            </h2>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              {section.description}
            </p>

            <img
              src={section.image}
              alt={section.title}
              className="rounded-xl border border-border shadow-lg"
            />
          </motion.div>
        ))}

        {/* Final Workflow Summary (UNCHANGED) */}
        <div className="glass-card rounded-3xl p-10 text-center">
          <h2 className="text-3xl font-bold gradient-text mb-6">
            Complete Workflow
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Prompt → CLIP Encoder → Text Embeddings → Noise Scheduler → U-Net →
            Base Model → Refiner Model → VAE Decoder → Final Image Output
          </p>
        </div>

      </div>
    </div>
  );
};

export default Architecture;