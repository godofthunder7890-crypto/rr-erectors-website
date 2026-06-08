import { useState } from "react";
import { useListGallery } from "@workspace/api-client-react";
import { ImageIcon } from "lucide-react";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string | undefined>(undefined);
  const { data: galleryItems, isLoading } = useListGallery({ category: activeCategory });

  const categories = [
    { id: undefined, label: "All Work" },
    { id: "EOT Cranes", label: "EOT Cranes" },
    { id: "Industrial Chimneys", label: "Industrial Chimneys" },
    { id: "Bridges & Girders", label: "Bridges & Girders" },
    { id: "Heavy Equipment", label: "Heavy Equipment" },
    { id: "PEB Structures", label: "PEB Structures" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-foreground text-background py-16 md:py-24 border-b-4 border-primary">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-4">Project Gallery</h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            A visual showcase of our heavy erection, dismantling, and structural engineering work.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12">
        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-sm font-bold uppercase tracking-wider transition-colors border ${
                activeCategory === cat.id 
                  ? "bg-primary border-primary text-primary-foreground" 
                  : "bg-transparent border-border text-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="aspect-square bg-muted animate-pulse border border-border" />
            ))}
          </div>
        ) : galleryItems && galleryItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {galleryItems.map((item) => (
              <div key={item.id} className="group relative aspect-square bg-muted overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all cursor-pointer">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest mb-1 block">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-bold text-white leading-tight">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-card border border-border flex flex-col items-center justify-center">
            <ImageIcon className="w-16 h-16 text-muted-foreground mb-4 opacity-50" />
            <h3 className="text-2xl font-bold uppercase text-foreground mb-2">No Projects Found</h3>
            <p className="text-muted-foreground">We couldn't find any gallery items for this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
