import { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowLeft,
  Image as ImageIcon,
  Loader2,
  RotateCcw,
  Download,
  Trash2,
  RefreshCw,
  Save,
} from "lucide-react";
import { Link } from "react-router-dom";

/* ---------------- RESOLUTIONS ---------------- */
const defaultResolutions = ["Default", "512×512", "768×768", "1024×1024"];
const extraResolutions = ["1280×1280", "1536×1536", "2048×2048"];

/* ---------------- LAYOUTS ---------------- */
const defaultLayouts = ["Default", "Square", "Portrait", "Landscape"];
const extraLayouts = ["Cinematic", "Wide", "Ultra-Wide", "Panorama"];

/* ---------------- IMAGE TYPES ---------------- */
const defaultImageTypes = ["Default", "Avatar", "Photorealistic", "AI Art"];
const extraImageTypes = [
  "Anime",
  "Cyberpunk",
  "Fantasy Art",
  "Watercolor",
  "Oil Painting",
  "Sketch",
  "3D Render",
  "Pixar Style",
  "Studio Ghibli",
  "Minimalist",
  "Concept Art",
  "Surrealism",
];

const Generate = () => {
  const [prompt, setPrompt] = useState("");
  const [resolution, setResolution] = useState(defaultResolutions[0]);
  const [layout, setLayout] = useState(defaultLayouts[0]);
  const [imageType, setImageType] = useState(defaultImageTypes[0]);

  const [showMoreRes, setShowMoreRes] = useState(false);
  const [showMoreLayout, setShowMoreLayout] = useState(false);
  const [showMoreType, setShowMoreType] = useState(false);

  const [generating, setGenerating] = useState(false);
  const [image, setImage] = useState<string | null>(null);

  /* -------- CLEAR -------- */
  const handleClear = () => {
    setPrompt("");
    setResolution(defaultResolutions[0]);
    setLayout(defaultLayouts[0]);
    setImageType(defaultImageTypes[0]);
    setShowMoreRes(false);
    setShowMoreLayout(false);
    setShowMoreType(false);
    setImage(null);
  };

  /* -------- GENERATE -------- */
  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    try {
      setGenerating(true);
      setImage(null);

      const response = await fetch(
        "     https://establishing-laptop-omissions-metal.trycloudflare.com/generate",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt,
            resolution,
            layout,
            imageType,
          }),
        }
      );

      if (!response.ok) throw new Error("Server error");

      const data = await response.json();

      // Smart base64 handling
      const base64String = data.image.startsWith("data:image")
        ? data.image
        : `data:image/png;base64,${data.image}`;

      setImage(base64String);

    } catch (err) {
      console.error("Generation error:", err);
      alert("Failed to generate image. Check backend.");
    } finally {
      setGenerating(false);
    }
  };

  /* -------- SAVE -------- */
  const handleSaveToGallery = () => {
    if (!image) return;

    const existing = JSON.parse(localStorage.getItem("gallery") || "[]");

    const newItem = {
      id: Date.now(),
      image,
      prompt,
      resolution,
      layout,
      imageType,
    };

    localStorage.setItem("gallery", JSON.stringify([newItem, ...existing]));
    alert("Saved to Gallery!");
  };

  const handleDelete = () => setImage(null);
  const handleRegenerate = () => handleGenerate();

  /* -------- DOWNLOAD JPG ONLY -------- */
  const handleDownload = () => {
    if (!image) return;

    const link = document.createElement("a");
    link.href = image;
    link.download = `sdxl-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen mesh-gradient noise-overlay relative">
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

      {/* Main */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* LEFT PANEL */}
          <div className="glass-card rounded-2xl p-8 flex flex-col gap-6">
            <h2 className="font-display text-2xl font-bold gradient-text">
              Generate Image
            </h2>

            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the image..."
              rows={4}
              className="w-full rounded-xl bg-muted/50 border border-border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
            />

            <FeatureSelector
              title="Resolution"
              options={defaultResolutions}
              extraOptions={extraResolutions}
              selected={resolution}
              setSelected={setResolution}
              showMore={showMoreRes}
              setShowMore={setShowMoreRes}
            />

            <FeatureSelector
              title="Layout"
              options={defaultLayouts}
              extraOptions={extraLayouts}
              selected={layout}
              setSelected={setLayout}
              showMore={showMoreLayout}
              setShowMore={setShowMoreLayout}
            />

            <FeatureSelector
              title="Image Type"
              options={defaultImageTypes}
              extraOptions={extraImageTypes}
              selected={imageType}
              setSelected={setImageType}
              showMore={showMoreType}
              setShowMore={setShowMoreType}
            />

            <div className="flex gap-4 mt-4">
              <motion.button
                onClick={handleGenerate}
                disabled={generating || !prompt.trim()}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="glow-button flex-1 py-4 rounded-xl text-lg font-semibold text-primary-foreground disabled:opacity-50"
              >
                {generating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin inline mr-2" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 inline mr-2" />
                    Generate
                  </>
                )}
              </motion.button>

              <button
                onClick={handleClear}
                className="ghost-button px-6 py-4 rounded-xl text-base font-medium flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Clear
              </button>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="glass-card rounded-2xl p-8 flex flex-col">
            <h2 className="font-display text-2xl font-bold gradient-text mb-6">
              Preview
            </h2>

            <div className="flex-1 flex flex-col items-center justify-center rounded-xl border border-border bg-muted/20 min-h-[400px] p-4">
              {generating ? (
                <Loader2 className="w-12 h-12 animate-spin text-primary" />
              ) : image ? (
                <>
                  <img
                    src={image}
                    alt="Generated"
                    className="max-w-md rounded-xl border border-border"
                  />

                  <div className="flex gap-3 flex-wrap justify-center mt-4">
                    <button
                      onClick={handleSaveToGallery}
                      className="glow-button px-4 py-2 rounded-lg text-sm flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      Save
                    </button>

                    <button
                      onClick={handleRegenerate}
                      className="ghost-button px-3 py-2 rounded-lg"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>

                    <button
                      onClick={handleDownload}
                      className="ghost-button px-3 py-2 rounded-lg flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Download JPG
                    </button>

                    <button
                      onClick={handleDelete}
                      className="ghost-button px-3 py-2 rounded-lg text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center text-muted-foreground">
                  <ImageIcon className="w-16 h-16 mx-auto mb-3 opacity-30" />
                  Your generated image will appear here
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

/* -------- FEATURE SELECTOR -------- */
const FeatureSelector = ({
  title,
  options,
  extraOptions,
  selected,
  setSelected,
  showMore,
  setShowMore,
}: any) => (
  <div>
    <h3 className="text-sm font-medium mb-2">{title}</h3>
    <div className="flex flex-wrap gap-3 mt-2">
      {[...options, ...(showMore ? extraOptions : [])].map((item: string) => (
        <motion.button
          key={item}
          onClick={() => setSelected(item)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
            selected === item
              ? "glow-button text-primary-foreground shadow-lg"
              : "glass border border-border text-muted-foreground hover:border-primary/50"
          }`}
        >
          {item}
        </motion.button>
      ))}

      <button
        onClick={() => setShowMore(!showMore)}
        className="ghost-button px-4 py-2.5 rounded-lg text-sm"
      >
        {showMore ? "Less" : "More"}
      </button>
    </div>
  </div>
);

export default Generate;
