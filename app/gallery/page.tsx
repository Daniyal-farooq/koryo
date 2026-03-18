"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { X } from "lucide-react"

const galleryImages = [
  {
    src: "/images/gallery/ramen-bowl.jpg",
    alt: "Signature Korean Ramen Bowl",
    category: "Ramen"
  },
  {
    src: "/images/gallery/dumplings.jpg",
    alt: "Handmade Korean Dumplings",
    category: "Appetizers"
  },
  {
    src: "/images/gallery/korean-fried-chicken.jpg",
    alt: "Crispy Korean Fried Chicken",
    category: "Appetizers"
  },
  {
    src: "/images/gallery/korean-soup.jpg",
    alt: "Traditional Kimchi Jjigae",
    category: "Soups"
  },
  {
    src: "/images/hero-korean-food.jpg",
    alt: "Premium Ramen Selection",
    category: "Ramen"
  },
  {
    src: "/images/gallery/coffee-latte.jpg",
    alt: "Artisan Coffee",
    category: "Beverages"
  },
  {
    src: "/images/gallery/banchan.jpg",
    alt: "Korean Side Dishes",
    category: "Sides"
  },
  {
    src: "/images/korean-bbq.jpg",
    alt: "Korean BBQ Platter",
    category: "Grilled"
  },
  {
    src: "/images/gallery/restaurant-ambiance.jpg",
    alt: "Koryo Restaurant Ambiance",
    category: "Ambiance"
  },
  {
    src: "/images/bibimbap.jpg",
    alt: "Classic Bibimbap",
    category: "Main Dishes"
  },
  {
    src: "/images/gallery/grilled-meat.jpg",
    alt: "Premium Grilled Bulgogi",
    category: "Grilled"
  },
  {
    src: "/images/korean-appetizers.jpg",
    alt: "Appetizer Selection",
    category: "Appetizers"
  },
]

const categories = ["All", "Ramen", "Appetizers", "Soups", "Grilled", "Beverages", "Ambiance"]

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredImages = activeCategory === "All"
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory)

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-[#8fa460]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="text-white/80 text-sm tracking-[0.3em] uppercase mb-4">
              Visual Journey
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
              Gallery
            </h1>
            <p className="text-white/90 text-lg max-w-2xl mx-auto">
              A glimpse into the artistry and flavors that make Koryo special. 
              Every dish is a masterpiece.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-20 z-40 bg-background border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex overflow-x-auto scrollbar-hide py-4 gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-[#8fa460] text-white"
                    : "bg-secondary text-foreground hover:bg-[#8fa460]/10"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.src}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group cursor-pointer"
                  onClick={() => setSelectedImage(image.src)}
                >
                  <div className="relative aspect-square overflow-hidden rounded-lg">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300 flex items-center justify-center">
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileHover={{ opacity: 1, y: 0 }}
                        className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      >
                        <p className="font-medium text-lg">{image.alt}</p>
                        <p className="text-sm text-white/80">{image.category}</p>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white p-2 hover:bg-white/10 rounded-full transition-colors"
              aria-label="Close lightbox"
            >
              <X size={32} />
            </button>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative max-w-5xl max-h-[85vh] w-full aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage}
                alt="Gallery image"
                fill
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
