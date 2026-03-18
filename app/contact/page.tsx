"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    details: ["123 Main Street", "City Center, Pakistan"]
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+92 326 7640000", "Mon-Sun: 11AM - 11PM"]
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["info@koryo.com", "reservations@koryo.com"]
  },
  {
    icon: Clock,
    title: "Opening Hours",
    details: ["Monday - Friday: 11AM - 11PM", "Saturday - Sunday: 10AM - 12AM"]
  }
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    message: ""
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Create WhatsApp message
    const whatsappMessage = `
Hello Koryo! I would like to make a reservation.

*Name:* ${formData.name}
*Email:* ${formData.email}
*Phone:* ${formData.phone}
*Date:* ${formData.date}
*Time:* ${formData.time}
*Number of Guests:* ${formData.guests}
*Message:* ${formData.message}
    `.trim()

    // Open WhatsApp with pre-filled message
    const whatsappUrl = `https://wa.me/923267640000?text=${encodeURIComponent(whatsappMessage)}`
    window.open(whatsappUrl, "_blank")

    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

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
              Get in Touch
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
              Contact Us
            </h1>
            <p className="text-white/90 text-lg max-w-2xl mx-auto">
              Have a question or want to make a reservation? We'd love to hear from you.
              Reach out to us or send us a message directly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-secondary p-6 rounded-lg text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#8fa460]/10 flex items-center justify-center">
                  <info.icon className="w-6 h-6 text-[#8fa460]" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {info.title}
                </h3>
                {info.details.map((detail, i) => (
                  <p key={i} className="text-muted-foreground text-sm">
                    {detail}
                  </p>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 lg:py-20 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-8">
                <p className="text-[#8fa460] text-sm tracking-[0.2em] uppercase mb-4">
                  Make a Reservation
                </p>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                  Send Us a Message
                </h2>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll get back to you as soon as possible,
                  or send your message directly via WhatsApp.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-foreground">
                      Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your name"
                      required
                      className="bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-foreground">
                      Email *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your@email.com"
                      required
                      className="bg-background"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-foreground">
                      Phone *
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+92 XXX XXXXXXX"
                      required
                      className="bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="guests" className="text-sm font-medium text-foreground">
                      Number of Guests
                    </label>
                    <Input
                      id="guests"
                      name="guests"
                      type="number"
                      min="1"
                      max="50"
                      value={formData.guests}
                      onChange={handleInputChange}
                      placeholder="How many people?"
                      className="bg-background"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="date" className="text-sm font-medium text-foreground">
                      Preferred Date
                    </label>
                    <Input
                      id="date"
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="time" className="text-sm font-medium text-foreground">
                      Preferred Time
                    </label>
                    <Input
                      id="time"
                      name="time"
                      type="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      className="bg-background"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Any special requests or messages..."
                    rows={4}
                    className="bg-background resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    type="submit"
                    size="lg"
                    className="bg-[#8fa460] hover:bg-[#6b7d47] text-white px-8 flex-1 sm:flex-none"
                  >
                    {isSubmitted ? (
                      <>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Message Sent!
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Send via WhatsApp
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={() => setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      date: "",
                      time: "",
                      guests: "",
                      message: ""
                    })}
                    className="border-[#8fa460] text-[#8fa460] hover:bg-[#8fa460] hover:text-white"
                  >
                    Clear Form
                  </Button>
                </div>
              </form>
            </motion.div>

            {/* Map & Info */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Map placeholder */}
              <div className="bg-background rounded-lg overflow-hidden shadow-lg h-64 lg:h-80 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#8fa460]/20 to-background"></div>
                <div className="relative z-10 text-center p-8">
                  <MapPin className="w-12 h-12 text-[#8fa460] mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Find Us Here
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    123 Main Street, City Center
                  </p>
                  <Button
                    asChild
                    variant="outline"
                    className="border-[#8fa460] text-[#8fa460] hover:bg-[#8fa460] hover:text-white"
                  >
                    <a
                      href="https://www.google.com/maps/place/Koryo/@31.4136441,73.1156175,16z/data=!4m6!3m5!1s0x392269d326525731:0xb9cdbe4b8013da19!8m2!3d31.4135546!4d73.1155244!16s%2Fg%2F11yv26t5f7?entry=ttu&g_ep=EgoyMDI2MDMxNS4wIKXMDSoASAFQAw%3D%3D"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get Directions
                    </a>
                  </Button>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="bg-background p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Quick Contact
                </h3>
                <p className="text-muted-foreground mb-6">
                  For immediate assistance, feel free to call us or reach out on WhatsApp.
                </p>
                <div className="space-y-3">
                  <a
                    href="tel:+923267640000"
                    className="flex items-center gap-3 text-foreground hover:text-[#8fa460] transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#8fa460]/10 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-[#8fa460]" />
                    </div>
                    <span>+92 326 7640000</span>
                  </a>
                  <a
                    href="mailto:info@koryo.com"
                    className="flex items-center gap-3 text-foreground hover:text-[#8fa460] transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#8fa460]/10 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-[#8fa460]" />
                    </div>
                    <span>info@koryo.com</span>
                  </a>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-[#8fa460] p-6 rounded-lg text-white">
                <h3 className="text-xl font-semibold mb-4">
                  Follow Us
                </h3>
                <p className="text-white/80 mb-4">
                  Stay updated with our latest dishes and special offers.
                </p>
                <div className="flex gap-4">
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="border-white bg-transparent text-white hover:bg-white hover:text-koryo"
                  >
                    <a
                      href="https://instagram.com/koryo"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Instagram
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="border-white bg-transparent text-white hover:bg-white hover:text-koryo"
                  >
                    <a
                      href="https://facebook.com/koryo"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Facebook
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
