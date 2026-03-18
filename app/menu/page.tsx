"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { cn } from "@/lib/utils"

const categories = [
  { id: "ramen", name: "Ramen" },
  { id: "soups", name: "Soups" },
  { id: "appetizers", name: "Appetizers" },
  { id: "continental", name: "Continental" },
  { id: "coffee", name: "Coffee & Beverages" },
  { id: "condiments", name: "Condiments" },
]

const menuItems = {
  ramen: [
    { name: "Ramen", description: "Classic Korean ramen with rich broth", price: 890 },
    { name: "Seafood Octopus", description: "Premium octopus ramen with seafood broth", price: 1290 },
    { name: "Spicy Beef Ramen", description: "Fiery beef broth with tender sliced beef", price: 990 },
    { name: "Vegetable Ramen", description: "Fresh vegetables in savory vegetable broth", price: 750 },
    { name: "Chicken Ramen", description: "Tender chicken pieces in light chicken broth", price: 850 },
    { name: "Kimchi Ramen", description: "Traditional kimchi-flavored ramen with pork", price: 920 },
  ],
  soups: [
    { name: "Kimchi Special Soup", description: "Traditional fermented kimchi soup", price: 650 },
    { name: "Tofu Soup", description: "Silky tofu in spicy broth", price: 550 },
    { name: "Seaweed Soup", description: "Light and healthy seaweed soup", price: 480 },
    { name: "Beef Bone Soup", description: "Rich bone broth simmered for hours", price: 750 },
    { name: "Mushroom Soup", description: "Mixed mushroom soup with herbs", price: 520 },
    { name: "Egg Drop Soup", description: "Classic egg drop soup", price: 380 },
  ],
  appetizers: [
    { name: "Dumpling", description: "Handmade Korean dumplings (6 pcs)", price: 450 },
    { name: "Spring Rolls", description: "Crispy vegetable spring rolls (4 pcs)", price: 380 },
    { name: "Fried Chicken Wings", description: "Korean-style fried wings", price: 550 },
    { name: "Veggie Sticks", description: "Fresh vegetables with dipping sauce", price: 320 },
    { name: "Crispy Tofu", description: "Golden fried tofu with spicy sauce", price: 420 },
    { name: "Korean Pancake", description: "Savory vegetable pancake", price: 480 },
    { name: "Cheese Corn", description: "Sweet corn with melted cheese", price: 390 },
    { name: "Garlic Bread", description: "Korean-style garlic bread", price: 280 },
  ],
  continental: [
    { name: "Grilled Chicken Steak", description: "Juicy chicken steak with herbs", price: 890 },
    { name: "Beef Steak", description: "Premium beef steak with sides", price: 1290 },
    { name: "Fish & Chips", description: "Crispy battered fish with fries", price: 750 },
    { name: "Pasta Alfredo", description: "Creamy white sauce pasta", price: 680 },
    { name: "Spaghetti Bolognese", description: "Classic meat sauce spaghetti", price: 720 },
    { name: "Club Sandwich", description: "Triple-decker club sandwich", price: 550 },
    { name: "Chicken Burger", description: "Crispy chicken burger with fries", price: 620 },
    { name: "Caesar Salad", description: "Fresh romaine with Caesar dressing", price: 480 },
  ],
  coffee: [
    { name: "Espresso", description: "Strong single shot espresso", price: 180 },
    { name: "Americano", description: "Classic black coffee", price: 220 },
    { name: "Cappuccino", description: "Espresso with steamed milk foam", price: 280 },
    { name: "Latte", description: "Smooth espresso with steamed milk", price: 300 },
    { name: "Mocha", description: "Chocolate espresso delight", price: 320 },
    { name: "Iced Coffee", description: "Refreshing cold brew", price: 280 },
    { name: "Green Tea", description: "Traditional Korean green tea", price: 200 },
    { name: "Fresh Juice", description: "Orange / Apple / Mixed fruit", price: 250 },
    { name: "Soft Drinks", description: "Coke / Sprite / Fanta", price: 120 },
    { name: "Mineral Water", description: "500ml bottled water", price: 80 },
  ],
  condiments: [
    { name: "Dumpling (Extra)", description: "Additional dumplings (2 pcs)", price: 190 },
    { name: "White Cheese Slice", description: "Premium cheese slice", price: 90 },
    { name: "White Cheese Stick", description: "Melty cheese stick", price: 50 },
    { name: "Crushed Mozzarella", description: "Shredded mozzarella topping", price: 280 },
    { name: "Egg", description: "Soft boiled egg", price: 80 },
    { name: "Mushrooms", description: "Fresh sliced mushrooms", price: 120 },
    { name: "Seaweed", description: "Dried seaweed sheets", price: 100 },
    { name: "Rice Cake", description: "Chewy Korean rice cakes", price: 150 },
    { name: "Bokk Sauce", description: "Special Korean sauce", price: 100 },
    { name: "Bologna", description: "Sliced bologna", price: 150 },
  ],
}

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("ramen")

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
              Discover Our
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
              Menu
            </h1>
            <p className="text-white/90 text-lg max-w-2xl mx-auto">
              Explore our carefully curated selection of authentic Korean dishes, 
              continental favorites, and refreshing beverages.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Menu Images from Koryo */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-lg">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-BPTOGBZI44YDG6A0pHkQKUjNvGMpkG.png"
                alt="Koryo Ramen Menu"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-lg">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-mMrgiZeqaDebfiAxhzTI7XBfPylAhm.png"
                alt="Koryo Condiments Menu"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-lg">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-CWZ6u18TNznBXfLyJESFpCAcqTFGxM.png"
                alt="Koryo Soups and Appetizers Menu"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="sticky top-20 z-40 bg-background border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex overflow-x-auto scrollbar-hide py-4 gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  "px-6 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300",
                  activeCategory === category.id
                    ? "bg-[#8fa460] text-white"
                    : "bg-secondary text-foreground hover:bg-[#8fa460]/10"
                )}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          {categories.map((category) => (
            <motion.div
              key={category.id}
              id={category.id}
              initial="initial"
              animate={activeCategory === category.id ? "animate" : "initial"}
              variants={fadeInUp}
              className={cn(
                "transition-all duration-300",
                activeCategory === category.id ? "block" : "hidden"
              )}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                  {category.name}
                </h2>
                <div className="w-24 h-1 bg-[#8fa460] mx-auto rounded-full" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {menuItems[category.id as keyof typeof menuItems]?.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="flex justify-between items-start gap-4 p-4 rounded-lg hover:bg-secondary/50 transition-colors"
                  >
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-1">
                        {item.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                    <p className="text-[#8fa460] font-bold whitespace-nowrap">
                      Rs. {item.price}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Order CTA */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
              Ready to Order?
            </h2>
            <p className="text-muted-foreground mb-6">
              Contact us directly or order through WhatsApp for quick delivery.
            </p>
            <a
              href="https://wa.me/923267640000?text=Hello!%20I%20would%20like%20to%20place%20an%20order%20from%20Koryo%20Restaurant."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-3 rounded-full font-medium hover:bg-[#128C7E] transition-colors"
            >
              Order on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>
    </>
  )
}
