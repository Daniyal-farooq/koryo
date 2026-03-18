"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Award, Users, Heart, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"

const values = [
  {
    icon: Award,
    title: "Authenticity",
    description: "We honor traditional Korean recipes while embracing modern culinary techniques to create dishes that are both authentic and innovative."
  },
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "Every dish is crafted with the freshest local produce and imported Korean specialties, ensuring quality in every bite."
  },
  {
    icon: Heart,
    title: "Passion",
    description: "Our chefs pour their hearts into every dish, bringing decades of culinary expertise and genuine love for Korean cuisine."
  },
  {
    icon: Users,
    title: "Community",
    description: "We believe in creating a welcoming space where families and friends can gather to share delicious food and create memories."
  }
]

const timeline = [
  {
    year: "2018",
    title: "The Beginning",
    description: "Koryo opened its doors with a vision to bring authentic Korean flavors to the community."
  },
  {
    year: "2019",
    title: "Menu Expansion",
    description: "We expanded our menu to include continental dishes and specialty coffee, catering to diverse tastes."
  },
  {
    year: "2021",
    title: "Community Recognition",
    description: "Recognized as one of the top Korean restaurants in the region for our commitment to quality."
  },
  {
    year: "2024",
    title: "Continued Growth",
    description: "Continuing to serve our community with expanded seating and an enhanced dining experience."
  }
]

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

export default function AboutPage() {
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
              Our Story
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
              About Koryo
            </h1>
            <p className="text-white/90 text-lg max-w-2xl mx-auto">
              A journey of passion, tradition, and culinary excellence in every dish we serve.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-[#8fa460] text-sm tracking-[0.2em] uppercase mb-4">
                The Korean Experience
              </p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6 text-balance">
                Where Tradition Meets Modern Dining
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Koryo was born from a deep passion for Korean cuisine and a desire to share 
                the rich culinary heritage of Korea with our community. Our name, inspired 
                by the historic Goryeo dynasty, reflects our commitment to honoring 
                traditional recipes while embracing contemporary culinary innovation.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                From our signature ramen, crafted with broths simmered for hours, to our 
                carefully prepared appetizers and sides, every dish at Koryo tells a story 
                of dedication, quality, and love for authentic flavors.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our team of skilled chefs brings years of experience and a genuine passion 
                for cooking, ensuring that each visit to Koryo is a memorable culinary journey.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
                <Image
                  src="/images/team-cooking.jpg"
                  alt="Koryo kitchen team at work"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-[#8fa460] rounded-lg -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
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
              What Drives Us
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground text-balance">
              Our Values
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-background p-8 rounded-lg text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#8fa460]/10 flex items-center justify-center">
                  <value.icon className="w-7 h-7 text-[#8fa460]" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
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
              Our Journey
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground text-balance">
              Milestones
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-6 mb-12 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-[#8fa460] flex items-center justify-center text-white font-bold">
                    {item.year}
                  </div>
                  {index < timeline.length - 1 && (
                    <div className="w-0.5 h-full bg-[#8fa460]/30 mt-4" />
                  )}
                </div>
                <div className="flex-1 pt-3">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#8fa460]">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6 text-balance">
              Ready to Experience Koryo?
            </h2>
            <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8">
              Join us for an unforgettable dining experience. Reserve your table today.
            </p>
            <Button 
              asChild 
              size="lg"
              className="bg-white text-[#8fa460] hover:bg-white/90 px-8"
            >
              <Link href="/contact">
                Make a Reservation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  )
}
