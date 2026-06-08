import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useListGallery } from "@workspace/api-client-react";
import { ImageIcon } from "lucide-react";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

const categories = [
  { id: undefined, label: "All Work" },
  { id: "EOT Cranes", label: "EOT Cranes" },
  { id: "Industrial Chimneys", label: "Industrial Chimneys" },
  { id: "Bridges & Girders", label: "Bridges & Girders" },
  { id: "Heavy Equipment", label: "Heavy Equipment" },
  { id: "PEB Structures", label: "PEB Structures" },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string | undefined>(undefined);
  const { data: galleryItems, isLoading } = useListGallery({ category: activeCategory });

  return (
    <div className="min-h-screen bg-background">

      {/* Header */}
      <div className="bg-foreground text-background py-16 md:py-24 border-b-4 border-primary overflow-hidden relative">
        <motion.div
          className="absolute left-0 bottom-0 w-64 h-64 bg-primary/5 -translate-x-1/3 translate-y-1/3"
          animate={{ rotate: [0, -360] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
        <div className="container mx-auto px-4 md:px-6 relative">
          <motion.p variants={fadeUp} initial="hidden" animate="visible" className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
            Project Showcase
          </motion.p>
          <motion.h1 variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.1 }} className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-4">
            Project Gallery
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.2 }} className="text-lg md:text-xl text-gray-400 max-w-3xl">
            A visual showcase of our heavy erection, dismantling, and structural engineering work across India.
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-10 md:py-14">

        {/* Filters */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap gap-2 mb-10 md:mb-12"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat.label}
              variants={fadeUp}
              onClick={() => setActiveCategory(cat.id)}
              whileTap={{ scale: 0.96 }}
              className={`px-4 py-2 text-xs md:text-sm font-bold uppercase tracking-wider transition-all border ${
                activeCategory === cat.id
                  ? "bg-primary border-primary text-primary-foreground shadow-md"
                  : "bg-transparent border-border text-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {cat.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="aspect-square bg-muted animate-pulse border border-border" />
            ))}
          </div>
        ) : galleryItems && galleryItems.length > 0 ? (
          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-6"
            >
              {galleryItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.35 }}
                  className="group relative aspect-square bg-muted overflow-hidden border border-border shadow-sm hover:shadow-xl cursor-pointer"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="text-[10px] md:text-xs font-bold text-primary uppercase tracking-widest mb-1 block">
                      {item.category}
                    </span>
                    <h3 className="text-sm md:text-base font-bold text-white leading-tight line-clamp-2">
                      {item.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        ) : (
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-center py-24 md:py-32 bg-card border border-border flex flex-col items-center justify-center"
          >
            <ImageIcon className="w-14 h-14 text-muted-foreground mb-4 opacity-50" />
            <h3 className="text-xl md:text-2xl font-bold uppercase text-foreground mb-2">No Projects Found</h3>
            <p className="text-muted-foreground text-sm">We couldn't find any gallery items for this category.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
