import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Sparkles, Trash2, Download } from "lucide-react";
import { Link } from "react-router-dom";

/* ---------------- STATIC IMAGES (UNCHANGED) ---------------- */
const galleryImages = [
  {
    id: 1,
    src: "https://picsum.photos/seed/landscape1/400/400",
    alt: "Mountain landscape at sunset",
    prompt: "Majestic mountain range at golden hour",
    category: "Landscape",
  },
  {
    id: 2,
    src: "https://picsum.photos/seed/portrait1/400/400",
    alt: "Portrait photography",
    prompt: "Professional portrait with soft lighting",
    category: "Portrait",
  },
  {
    id: 3,
    src: "https://picsum.photos/seed/architecture1/400/400",
    alt: "Modern architecture",
    prompt: "Contemporary glass building reflection",
    category: "Architecture",
  },
  {
    id: 4,
    src: "https://picsum.photos/seed/nature1/400/400",
    alt: "Tropical nature",
    prompt: "Lush tropical forest with sunlight",
    category: "Nature",
  },
  {
    id: 5,
    src: "https://picsum.photos/seed/city1/400/400",
    alt: "City skyline",
    prompt: "Downtown cityscape at night",
    category: "Urban",
  },
  {
    id: 6,
    src: "https://picsum.photos/seed/product1/400/400",
    alt: "Product photography",
    prompt: "Minimalist product shot",
    category: "Product",
  },
];

/* ---------------- TRENDING ---------------- */
const trendingImages = [
  "https://picsum.photos/seed/trend1/300/300",
  "https://picsum.photos/seed/trend2/300/300",
  "https://picsum.photos/seed/trend3/300/300",
  "https://picsum.photos/seed/trend4/300/300",
  "https://picsum.photos/seed/trend5/300/300",
  "https://picsum.photos/seed/trend6/300/300",
];

interface SavedItem {
  id: number;
  image: string;
  prompt: string;
  resolution: string;
  layout: string;
  imageType: string;
}

const GallerySection = () => {
  const [flippedId, setFlippedId] = useState<number | null>(null);
  const [selectedImage, setSelectedImage] = useState<any>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [savedImages, setSavedImages] = useState<SavedItem[]>([]);

  /* -------- LOAD SAVED IMAGES -------- */
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("gallery") || "[]");
    setSavedImages(stored);
  }, []);

  /* -------- DELETE SAVED IMAGE -------- */
  const handleDelete = (id: number) => {
    const updated = savedImages.filter((item) => item.id !== id);
    setSavedImages(updated);
    localStorage.setItem("gallery", JSON.stringify(updated));
  };

  /* -------- DOWNLOAD -------- */
  const handleDownload = (image: string) => {
    const link = document.createElement("a");
    link.href = image;
    link.download = `gallery-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleClick = (image: any) => {
    setSelectedImage(image);
    setModalOpen(true);
  };

  return (
    <section id="gallery" className="section-padding">
      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold gradient-text mb-4">
            Gallery
          </h2>
          <p className="text-muted-foreground text-lg">
            Hover over an image to see the prompt used to generate it.
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* -------- SAVED IMAGES FIRST -------- */}
          {savedImages.map((image) => (
            <div
              key={`saved-${image.id}`}
              className="relative w-full aspect-square cursor-pointer"
              style={{ perspective: 1400 }}
              onMouseEnter={() => setFlippedId(image.id)}
              onMouseLeave={() => setFlippedId(null)}
              onClick={() => handleClick(image)}
            >
              <motion.div
                animate={{ rotateY: flippedId === image.id ? 180 : 0 }}
                transition={{ duration: 0.8 }}
                className="relative w-full h-full"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* FRONT */}
                <div
                  className="absolute inset-0 rounded-2xl overflow-hidden glass-card border-2 border-primary"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <img
                    src={image.image}
                    alt="Saved"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* BACK */}
                <div
                  className="absolute inset-0 rounded-2xl glass-card flex flex-col justify-between p-6"
                  style={{
                    transform: "rotateY(180deg)",
                    backfaceVisibility: "hidden",
                  }}
                >
                  <div>
                    <p className="text-sm font-medium mb-3">
                      {image.prompt}
                    </p>
                    <div className="text-xs text-muted-foreground space-y-1">
                      <p>Resolution: {image.resolution}</p>
                      <p>Layout: {image.layout}</p>
                      <p>Type: {image.imageType}</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDownload(image.image);
                      }}
                      className="text-blue-400 text-sm flex items-center gap-1"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(image.id);
                      }}
                      className="text-red-400 text-sm flex items-center gap-1"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}

          {/* -------- EXISTING STATIC IMAGES (UNCHANGED) -------- */}
          {galleryImages.map((image) => (
            <div
              key={`static-${image.id}`}
              className="relative w-full aspect-square cursor-pointer"
              style={{ perspective: 1400 }}
              onMouseEnter={() => setFlippedId(image.id + 1000)}
              onMouseLeave={() => setFlippedId(null)}
              onClick={() => handleClick(image)}
            >
              <motion.div
                animate={{
                  rotateY:
                    flippedId === image.id + 1000 ? 180 : 0,
                }}
                transition={{ duration: 0.8 }}
                className="relative w-full h-full"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* FRONT */}
                <div
                  className="absolute inset-0 rounded-2xl overflow-hidden glass-card"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* BACK */}
                <div
                  className="absolute inset-0 rounded-2xl glass-card flex flex-col items-center justify-center p-6 text-center"
                  style={{
                    transform: "rotateY(180deg)",
                    backfaceVisibility: "hidden",
                  }}
                >
                  <span className="text-xs font-semibold text-primary/80 mb-3 uppercase">
                    {image.category}
                  </span>
                  <p className="text-sm font-medium">
                    {image.prompt}
                  </p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            to="/generate"
            className="glow-button inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-primary-foreground"
          >
            <Sparkles className="w-4 h-4" />
            Create Your Own
          </Link>
        </div>
      </div>

      {/* MODAL (UNCHANGED) */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-4xl bg-card/95 backdrop-blur-xl border-border glass">
          <DialogHeader>
            <DialogTitle className="text-xl font-display font-bold gradient-text">
              Trending & Related
            </DialogTitle>
            {selectedImage && (
              <p className="text-sm text-muted-foreground mt-1">
                Similar to: {selectedImage.prompt}
              </p>
            )}
          </DialogHeader>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4 max-h-[60vh] overflow-y-auto">
            {trendingImages.map((src, i) => (
              <div
                key={i}
                className="aspect-square rounded-xl overflow-hidden border border-border/50"
              >
                <img
                  src={src}
                  alt={`Trending ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          <Link
            to="/generate"
            onClick={() => setModalOpen(false)}
            className="glow-button mt-6 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-primary-foreground w-full sm:w-auto"
          >
            <Sparkles className="w-4 h-4" />
            Generate Similar
          </Link>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default GallerySection;
