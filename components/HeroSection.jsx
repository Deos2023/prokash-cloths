"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const HeroSection = () => {
  const [currentImage, setCurrentImage] = useState(0);
  
  const heroImages = [
    "/hero.jpeg",
    "/hero2.jpg", 
    "/hero3.jpeg"
  ];

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % heroImages.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Background Images Slider */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImage}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
          >
            <Image
              src={heroImages[currentImage]}
              alt="Premium Clothing Collection"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/70 via-primary-700/50 to-black/60"></div>
        
        {/* Subtle Pattern Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:20px_20px]"></div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevImage}
        className="absolute left-4 md:left-8 z-20 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-full p-3 transition-all duration-300 group"
      >
        <ChevronLeft className="w-6 h-6 text-white group-hover:text-gold-400 transition-colors" />
      </button>
      
      <button
        onClick={nextImage}
        className="absolute right-4 md:right-8 z-20 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-full p-3 transition-all duration-300 group"
      >
        <ChevronRight className="w-6 h-6 text-white group-hover:text-gold-400 transition-colors" />
      </button>

      {/* Image Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImage(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentImage
                ? "bg-gold-400 scale-125"
                : "bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>

      {/* Premium Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto mt-16">
        {/* Premium Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-gold-400/20 to-gold-600/20 backdrop-blur-sm border border-gold-400/30 rounded-full px-6 py-3 mb-8 mt-"
        >
          <Star className="w-5 h-5 text-gold-400 fill-current" />
          <span className="font-poppins font-semibold text-gold-300 tracking-wider text-sm">
            KOLKATA'S PREMIUM DESTINATION
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mb-6"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-playfair font-bold mb-4 leading-tight">
            PROKASH
            <span className="block text-4xl md:text-6xl lg:text-7xl text-gold-400 mt-2">
              CLOTHES
            </span>
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-8"
        >
          <p className="text-xl md:text-2xl lg:text-3xl font-poppins font-light mb-4 text-white/90">
            Used Clothing Store in Kolkata
          </p>
          <p className="text-lg md:text-xl font-poppins text-white/70 max-w-2xl mx-auto">
            Curated fashion at exceptional value. Experience designer quality with sustainable style.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.button
            className="group bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-500 hover:to-gold-700 text-white font-poppins font-bold px-8 py-4 rounded-2xl text-lg transition-all duration-300 shadow-2xl shadow-gold-400/30 hover:shadow-gold-400/50 flex items-center space-x-3"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(212, 175, 55, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
          >
            <span>Visit Our Store</span>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.div>
          </motion.button>
          
          <motion.button
            className="group bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white font-poppins font-semibold px-8 py-4 rounded-2xl text-lg transition-all duration-300 flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('collection').scrollIntoView({ behavior: 'smooth' })}
          >
            <span>View Collection</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-12 flex flex-wrap justify-center gap-8 text-white/60"
        >
          <div className="text-center">
            <div className="font-playfair text-2xl text-gold-400 font-bold">10+</div>
            <div className="font-poppins text-sm">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="font-playfair text-2xl text-gold-400 font-bold">1200+</div>
            <div className="font-poppins text-sm">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="font-playfair text-2xl text-gold-400 font-bold">80+</div>
            <div className="font-poppins text-sm"> Brands</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 right-8 z-20 hidden lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <motion.div
          className="text-white/60 text-sm font-poppins flex items-center space-x-2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span>Scroll</span>
          <ChevronRight className="w-4 h-4 rotate-90" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;