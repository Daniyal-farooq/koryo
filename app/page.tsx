"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Clock, MapPin, Award, Utensils } from "lucide-react"
import { Button } from "@/components/ui/button"

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15
    }
  }
}

const featuredDishes = [
  {
    name: "Signature Ramen",
    description: "Rich broth, hand-pulled noodles, and premium toppings",
    image: "/images/hero-korean-food.jpg",
    price: "From Rs. 890"
  },
  {
    name: "Korean BBQ",
    description: "Premium cuts grilled at your table with traditional sides",
    image: "/images/korean-bbq.jpg",
    price: "From Rs. 1,290"
  },
  {
    name: "Bibimbap",
    description: "Mixed rice bowl with fresh vegetables and gochujang",
    image: "/images/bibimbap.jpg",
    price: "From Rs. 750"
  }
]

const features = [
  {
    icon: Award,
    title: "Authentic Recipes",
    description: "Traditional Korean recipes passed down through generations"
  },
  {
    icon: Utensils,
    title: "Fresh Ingredients",
    description: "Locally sourced produce and imported Korean specialties"
  },
  {
    icon: Clock,
    title: "Quick Service",
    description: "Efficient kitchen ensuring minimal wait times"
  },
  {
    icon: MapPin,
    title: "Prime Location",
    description: "Conveniently located in the heart of the city"
  }
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/restaurant-interior.jpg"
            alt="Koryo Restaurant Interior"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/70" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-4xl mx-auto"
          >
            <motion.p
              variants={fadeInUp}
              className="text-[#a8b87d] text-sm tracking-[0.3em] uppercase mb-6"
            >
              Welcome to Koryo
            </motion.p>
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight text-balance"
            >
              Experience the Art of
              <span className="block text-[#8fa460]">Korean Cuisine</span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 text-pretty"
            >
              Discover authentic Korean flavors crafted with passion. From sizzling ramen 
              to traditional appetizers, every dish tells a story.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button 
                asChild 
                size="lg"
                className="bg-[#8fa460] hover:bg-[#6b7d47] text-white px-8"
              >
                <Link href="/menu">
                  Explore Menu
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white bg-transparent text-white hover:bg-white hover:text-koryo px-8"
              >
                <Link href="/contact">Reserve a Table</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2"
          >
            <motion.div className="w-1.5 h-3 bg-white/80 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-[#8fa460] text-sm tracking-[0.2em] uppercase mb-4">
              Why Choose Us
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground text-balance">
              The Koryo Experience
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#8fa460]/10 flex items-center justify-center group-hover:bg-[#8fa460] transition-colors duration-300">
                  <feature.icon className="w-7 h-7 text-[#8fa460] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-[#8fa460] text-sm tracking-[0.2em] uppercase mb-4">
              Our Specialties
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground text-balance">
              Signature Dishes
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDishes.map((dish, index) => (
              <motion.div
                key={dish.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg mb-6">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {dish.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-3">
                  {dish.description}
                </p>
                <p className="text-[#8fa460] font-semibold">
                  {dish.price}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Button 
              asChild 
              size="lg"
              className="bg-[#8fa460] hover:bg-[#6b7d47] text-white px-8"
            >
              <Link href="/menu">
                View Full Menu
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
                <Image
                  src="/images/chef-cooking.jpg"
                  alt="Koryo Chef preparing food"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-[#8fa460] rounded-lg -z-10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-[#8fa460] text-sm tracking-[0.2em] uppercase mb-4">
                Our Story
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
                A Passion for Authentic Korean Flavors
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                At Koryo, we bring the rich culinary traditions of Korea to your table. 
                Our chefs craft each dish with meticulous attention to detail, using 
                time-honored recipes and the freshest ingredients.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                From our signature ramen to our carefully selected appetizers, every 
                bite is a journey through the vibrant flavors of Korean cuisine.
              </p>
              <Button 
                asChild 
                variant="outline"
                className="border-[#8fa460] text-[#8fa460] hover:bg-[#8fa460] hover:text-white"
              >
                <Link href="/about">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/korean-appetizers.jpg"
            alt="Korean Food Background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#8fa460]/90" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-6 text-balance">
              Ready to Experience Koryo?
            </h2>
            <p className="text-white/90 text-lg max-w-2xl mx-auto mb-10">
              Reserve your table today or order directly through WhatsApp for a convenient 
              dining experience at home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild 
                size="lg"
                className="bg-white text-[#8fa460] hover:bg-white/90 px-8"
              >
                <Link href="/contact">Make a Reservation</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white bg-transparent text-white hover:bg-white hover:text-koryo px-8"
              >
                <a
                  href="https://wa.me/923267640000?text=Hello!%20I%20would%20like%20to%20place%20an%20order%20from%20Koryo%20Restaurant."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Order on WhatsApp
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
