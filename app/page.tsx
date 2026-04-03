"use client"

import { useState, useEffect, useRef } from "react"
import { Menu, X, ChevronDown, Clock, MapPin, Phone, Mail, Star, Instagram, Facebook, Twitter } from "lucide-react"

// Menu data
const menuItems = [
  { id: 1, name: "Margherita Pizza", category: "pizza", price: 18, description: "Fresh tomatoes, mozzarella, basil, olive oil", image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop" },
  { id: 2, name: "Pepperoni Pizza", category: "pizza", price: 22, description: "Spicy pepperoni, mozzarella, tomato sauce", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop" },
  { id: 3, name: "Truffle Pizza", category: "pizza", price: 28, description: "Black truffle, wild mushrooms, fontina cheese", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop" },
  { id: 4, name: "Classic Burger", category: "burgers", price: 16, description: "Angus beef, cheddar, lettuce, tomato, special sauce", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop" },
  { id: 5, name: "Wagyu Burger", category: "burgers", price: 32, description: "Premium wagyu beef, truffle aioli, caramelized onions", image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop" },
  { id: 6, name: "Mushroom Swiss", category: "burgers", price: 19, description: "Grilled portobello, swiss cheese, garlic butter", image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&h=300&fit=crop" },
  { id: 7, name: "Signature Cocktail", category: "drinks", price: 14, description: "Premium spirits, fresh citrus, house bitters", image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=300&fit=crop" },
  { id: 8, name: "Aged Wine", category: "drinks", price: 18, description: "2018 Reserve Cabernet Sauvignon", image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=300&fit=crop" },
  { id: 9, name: "Craft Mocktail", category: "drinks", price: 10, description: "Fresh fruits, herbs, sparkling water", image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400&h=300&fit=crop" },
]

// Gallery images
const galleryImages = [
  { id: 1, src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop", alt: "Restaurant Interior" },
  { id: 2, src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop", alt: "Fine Dining" },
  { id: 3, src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=400&fit=crop", alt: "Chef Preparing" },
  { id: 4, src: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=600&h=400&fit=crop", alt: "Elegant Bar" },
  { id: 5, src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=400&fit=crop", alt: "Signature Dish" },
  { id: 6, src: "https://images.unsplash.com/photo-1482275548304-a58859dc31b7?w=600&h=400&fit=crop", alt: "Private Dining" },
]

export default function RestaurantPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState("all")
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", date: "", time: "", guests: "2", message: "" })
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set())
  const [hasMounted, setHasMounted] = useState(false)
  
  const sectionRefs = {
    hero: useRef<HTMLElement>(null),
    menu: useRef<HTMLElement>(null),
    about: useRef<HTMLElement>(null),
    gallery: useRef<HTMLElement>(null),
    reservation: useRef<HTMLElement>(null),
    contact: useRef<HTMLElement>(null),
  }

  // Ensure client-side only state updates after mount
  useEffect(() => {
    setHasMounted(true)
  }, [])

  // Scroll detection for sticky navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set(prev).add(entry.target.id))
          }
        })
      },
      { threshold: 0.1 }
    )

    Object.values(sectionRefs).forEach((ref) => {
      if (ref.current) observer.observe(ref.current)
    })

    return () => observer.disconnect()
  }, [])

  // Filter menu items
  const filteredMenu = activeFilter === "all" 
    ? menuItems 
    : menuItems.filter((item) => item.category === activeFilter)

  // Form validation
  const validateForm = () => {
    const errors: Record<string, string> = {}
    if (!formData.name.trim()) errors.name = "Name is required"
    if (!formData.email.trim()) errors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errors.email = "Invalid email format"
    if (!formData.date) errors.date = "Date is required"
    if (!formData.time) errors.time = "Time is required"
    return errors
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errors = validateForm()
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }
    setFormErrors({})
    setFormSubmitted(true)
    setTimeout(() => {
      setFormSubmitted(false)
      setFormData({ name: "", email: "", phone: "", date: "", time: "", guests: "2", message: "" })
    }, 3000)
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/95 backdrop-blur-md shadow-lg shadow-black/20" : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <div className="flex-shrink-0">
              <span className="font-serif text-2xl font-bold text-gold">NOIR BISTRO</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {["menu", "about", "gallery", "reservation", "contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-foreground/80 hover:text-gold transition-colors duration-200 capitalize text-sm tracking-wider"
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => scrollToSection("reservation")}
                className="bg-gold text-background px-6 py-2 text-sm tracking-wider hover:bg-gold-dark transition-colors duration-200"
              >
                BOOK A TABLE
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-foreground p-2"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-background/98 backdrop-blur-md border-t border-border animate-fade-in">
            <div className="px-4 py-6 space-y-4">
              {["menu", "about", "gallery", "reservation", "contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left text-foreground/80 hover:text-gold transition-colors duration-200 capitalize py-2 text-lg"
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => scrollToSection("reservation")}
                className="w-full bg-gold text-background px-6 py-3 text-sm tracking-wider hover:bg-gold-dark transition-colors duration-200 mt-4"
              >
                BOOK A TABLE
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        ref={sectionRefs.hero}
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=1080&fit=crop')`,
          }}
        >
          <div className="absolute inset-0 bg-black/70" />
        </div>

        {/* Hero Content */}
        <div className={`relative z-10 text-center px-4 max-w-4xl mx-auto ${hasMounted && visibleSections.has("hero") ? "animate-fade-in-up" : "opacity-0"}`}>
          <p className="text-gold tracking-[0.3em] text-sm mb-4">WELCOME TO</p>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 text-balance">
            NOIR BISTRO
          </h1>
          <p className="text-foreground/70 text-lg sm:text-xl mb-8 max-w-2xl mx-auto text-pretty">
            Experience culinary excellence in an atmosphere of refined elegance. Where every dish tells a story.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection("reservation")}
              className="bg-gold text-background px-8 py-4 text-sm tracking-wider hover:bg-gold-dark transition-all duration-200 hover:scale-105 active:scale-95"
            >
              BOOK A TABLE
            </button>
            <button
              onClick={() => scrollToSection("menu")}
              className="border border-gold text-gold px-8 py-4 text-sm tracking-wider hover:bg-gold hover:text-background transition-all duration-200 hover:scale-105 active:scale-95"
            >
              VIEW MENU
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-gold" />
        </div>
      </section>

      {/* Menu Section */}
      <section
        ref={sectionRefs.menu}
        id="menu"
        className="py-20 sm:py-32 px-4"
      >
        <div className={`max-w-7xl mx-auto ${hasMounted && visibleSections.has("menu") ? "animate-fade-in-up" : "opacity-0"}`}>
          <div className="text-center mb-16">
            <p className="text-gold tracking-[0.3em] text-sm mb-4">DISCOVER</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">Our Menu</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Crafted with passion using the finest ingredients from local and international sources
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {["all", "pizza", "burgers", "drinks"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 text-sm tracking-wider transition-all duration-200 capitalize ${
                  activeFilter === filter
                    ? "bg-gold text-background"
                    : "border border-border text-foreground/70 hover:border-gold hover:text-gold"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Menu Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredMenu.map((item, index) => (
              <div
                key={item.id}
                className="group bg-card border border-border overflow-hidden hover:border-gold/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-gold/5"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-gold transition-colors duration-200">
                      {item.name}
                    </h3>
                    <span className="text-gold font-bold">${item.price}</span>
                  </div>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        ref={sectionRefs.about}
        id="about"
        className="py-20 sm:py-32 px-4 bg-secondary/30"
      >
        <div className={`max-w-7xl mx-auto ${hasMounted && visibleSections.has("about") ? "animate-fade-in-up" : "opacity-0"}`}>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=600&h=800&fit=crop"
                alt="Chef at work"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-gold p-8 hidden sm:block">
                <p className="font-serif text-4xl font-bold text-background">25+</p>
                <p className="text-background/80 text-sm">Years of Excellence</p>
              </div>
            </div>
            <div>
              <p className="text-gold tracking-[0.3em] text-sm mb-4">OUR STORY</p>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6">
                A Legacy of Culinary Excellence
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Founded in 1998, Noir Bistro has been a beacon of culinary excellence in the heart of the city. Our philosophy is simple: use the finest ingredients, employ masterful techniques, and create dishes that leave lasting impressions.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Led by our award-winning Executive Chef, our kitchen team brings together traditional techniques with modern innovation, resulting in a menu that surprises and delights with every bite.
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { number: "50+", label: "Menu Items" },
                  { number: "15K+", label: "Happy Guests" },
                  { number: "12", label: "Awards Won" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-serif text-3xl font-bold text-gold">{stat.number}</p>
                    <p className="text-muted-foreground text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section
        ref={sectionRefs.gallery}
        id="gallery"
        className="py-20 sm:py-32 px-4"
      >
        <div className={`max-w-7xl mx-auto ${visibleSections.has("gallery") ? "animate-fade-in-up" : "opacity-0"}`}>
          <div className="text-center mb-16">
            <p className="text-gold tracking-[0.3em] text-sm mb-4">VISUAL JOURNEY</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">Gallery</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Take a glimpse into the world of Noir Bistro
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((image) => (
              <button
                key={image.id}
                onClick={() => setSelectedImage(image)}
                className="relative overflow-hidden group aspect-[4/3] cursor-pointer"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-foreground font-serif text-lg">{image.alt}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-foreground hover:text-gold transition-colors"
          >
            <X className="h-8 w-8" />
          </button>
          <div className="animate-scale-in max-w-4xl w-full">
            <img
              src={selectedImage.src.replace('w=600', 'w=1200').replace('h=400', 'h=800')}
              alt={selectedImage.alt}
              className="w-full h-auto max-h-[80vh] object-contain"
            />
            <p className="text-center text-foreground mt-4 font-serif text-xl">{selectedImage.alt}</p>
          </div>
        </div>
      )}

      {/* Reservation Section */}
      <section
        ref={sectionRefs.reservation}
        id="reservation"
        className="py-20 sm:py-32 px-4 bg-secondary/30"
      >
        <div className={`max-w-4xl mx-auto ${visibleSections.has("reservation") ? "animate-fade-in-up" : "opacity-0"}`}>
          <div className="text-center mb-16">
            <p className="text-gold tracking-[0.3em] text-sm mb-4">RESERVE</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">Book a Table</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Secure your spot for an unforgettable dining experience
            </p>
          </div>

          {formSubmitted ? (
            <div className="bg-gold/10 border border-gold p-8 text-center animate-scale-in">
              <Star className="h-12 w-12 text-gold mx-auto mb-4" />
              <h3 className="font-serif text-2xl text-foreground mb-2">Reservation Confirmed!</h3>
              <p className="text-muted-foreground">
                Thank you, {formData.name}. We&apos;ve sent a confirmation to {formData.email}.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-card border border-border p-8 sm:p-12">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-foreground/80 mb-2">Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full bg-input border ${formErrors.name ? 'border-red-500' : 'border-border'} px-4 py-3 text-foreground focus:outline-none focus:border-gold transition-colors`}
                    placeholder="Your name"
                  />
                  {formErrors.name && <p className="text-red-500 text-sm mt-1">{formErrors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm text-foreground/80 mb-2">Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full bg-input border ${formErrors.email ? 'border-red-500' : 'border-border'} px-4 py-3 text-foreground focus:outline-none focus:border-gold transition-colors`}
                    placeholder="your@email.com"
                  />
                  {formErrors.email && <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm text-foreground/80 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-input border border-border px-4 py-3 text-foreground focus:outline-none focus:border-gold transition-colors"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div>
                  <label className="block text-sm text-foreground/80 mb-2">Number of Guests</label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full bg-input border border-border px-4 py-3 text-foreground focus:outline-none focus:border-gold transition-colors"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-foreground/80 mb-2">Date *</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className={`w-full bg-input border ${formErrors.date ? 'border-red-500' : 'border-border'} px-4 py-3 text-foreground focus:outline-none focus:border-gold transition-colors`}
                  />
                  {formErrors.date && <p className="text-red-500 text-sm mt-1">{formErrors.date}</p>}
                </div>
                <div>
                  <label className="block text-sm text-foreground/80 mb-2">Time *</label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className={`w-full bg-input border ${formErrors.time ? 'border-red-500' : 'border-border'} px-4 py-3 text-foreground focus:outline-none focus:border-gold transition-colors`}
                  >
                    <option value="">Select time</option>
                    {["17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"].map((time) => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                  {formErrors.time && <p className="text-red-500 text-sm mt-1">{formErrors.time}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm text-foreground/80 mb-2">Special Requests</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full bg-input border border-border px-4 py-3 text-foreground focus:outline-none focus:border-gold transition-colors resize-none"
                    placeholder="Any dietary requirements or special occasions?"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full mt-8 bg-gold text-background py-4 text-sm tracking-wider hover:bg-gold-dark transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                CONFIRM RESERVATION
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section
        ref={sectionRefs.contact}
        id="contact"
        className="py-20 sm:py-32 px-4"
      >
        <div className={`max-w-7xl mx-auto ${visibleSections.has("contact") ? "animate-fade-in-up" : "opacity-0"}`}>
          <div className="text-center mb-16">
            <p className="text-gold tracking-[0.3em] text-sm mb-4">GET IN TOUCH</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">Contact Us</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: MapPin, title: "Location", content: "123 Luxury Avenue, New York, NY 10001" },
              { icon: Clock, title: "Opening Hours", content: "Mon-Sun: 5:00 PM - 11:00 PM" },
              { icon: Phone, title: "Phone", content: "+1 (555) 123-4567" },
              { icon: Mail, title: "Email", content: "reservations@noirbistro.com" },
            ].map((item) => (
              <div key={item.title} className="text-center p-6 border border-border hover:border-gold/50 transition-colors duration-300 group">
                <item.icon className="h-8 w-8 text-gold mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="font-serif text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary/50 border-t border-border py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div>
              <span className="font-serif text-2xl font-bold text-gold">NOIR BISTRO</span>
              <p className="text-muted-foreground text-sm mt-2">Experience culinary excellence.</p>
            </div>
            <div className="flex justify-center gap-6">
              {[Instagram, Facebook, Twitter].map((Icon, index) => (
                <button
                  key={index}
                  className="text-foreground/50 hover:text-gold transition-colors duration-200 hover:scale-110 active:scale-95"
                >
                  <Icon className="h-6 w-6" />
                </button>
              ))}
            </div>
            <div className="text-center md:text-right">
              <p className="text-muted-foreground text-sm">
                &copy; 2026 Noir Bistro. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
