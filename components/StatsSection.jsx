"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import CountUp from "react-countup";
import { Star, Users, Shirt, Clock } from "lucide-react";

const StatsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const [hasCounted, setHasCounted] = useState(false);

  useEffect(() => {
    if (isInView && !hasCounted) {
      setHasCounted(true);
    }
  }, [isInView, hasCounted]);

  const stats = [
    { 
      number: 1200, 
      label: "Happy Customers", 
      suffix: "+", 
      icon: Users,
      description: "Satisfied clients across Kolkata"
    },
    { 
      number: 80, 
      label: "Premium Brands", 
      suffix: "+", 
      icon: Shirt,
      description: "Curated luxury collections"
    },
    { 
      number: 10, 
      label: "Years of Excellence", 
      suffix: "+", 
      icon: Clock,
      description: "Trusted service since 2013"
    },
  ];

  return (
    <section
      ref={ref}
      className="relative min-h-[60vh] flex items-center justify-center overflow-hidden"
    >
      {/* Premium Background with Multiple Layers */}
      <div className="absolute inset-0">
        {/* Main Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{ backgroundImage: "url('/clothes.jpg')" }}
        />
        
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/80 via-primary-700/70 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/40" />
        
        {/* Animated Pattern Overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.3)_1px,transparent_1px)] bg-[length:40px_40px] animate-pulse-slow" />
        </div>
        
        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-gold-400/30 rounded-full"
              initial={{ 
                x: Math.random() * 100 + 'vw', 
                y: Math.random() * 100 + 'vh',
                scale: 0 
              }}
              animate={{ 
                y: [null, -20, 0],
                scale: [0, 1, 0],
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-gold-400/20 to-gold-600/20 backdrop-blur-sm border border-gold-400/30 rounded-full px-6 py-3 mb-6">
            <Star className="w-5 h-5 text-gold-400 fill-current" />
            <span className="font-poppins font-semibold text-gold-300 tracking-wider text-sm">
              TRUSTED EXCELLENCE
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-white mb-6">
            Why Choose <span className="text-gold-400">PROKASH</span>
          </h2>
          <p className="text-xl text-white/80 font-poppins max-w-2xl mx-auto">
            A decade of delivering  fashion experiences with unmatched quality and customer satisfaction
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.8 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -10,
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
              className="group relative"
            >
              {/* Card Background */}
              <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 text-center shadow-2xl shadow-black/20 hover:shadow-gold-400/10 transition-all duration-500 overflow-hidden">
                
                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Animated Border */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-gold-400/0 via-gold-400/30 to-gold-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Icon Container */}
                <motion.div 
                  className="relative z-10 inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-gold-400 to-gold-600 rounded-2xl mb-6 shadow-lg shadow-gold-400/30 group-hover:shadow-gold-400/50 transition-shadow duration-300"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <stat.icon className="w-8 h-8 text-white" />
                </motion.div>

                {/* Number Counter */}
                <motion.div 
                  className="relative z-10 text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-gold-400 mb-2"
                  initial={{ scale: 0.5 }}
                  animate={isInView ? { scale: 1 } : { scale: 0.5 }}
                  transition={{ duration: 0.8, delay: index * 0.2 + 0.5, type: "spring" }}
                >
                  {hasCounted && (
                    <CountUp
                      end={stat.number}
                      duration={3}
                      suffix={stat.suffix}
                      separator=","
                    />
                  )}
                </motion.div>

                {/* Label */}
                <h3 className="relative z-10 text-xl md:text-2xl font-poppins font-semibold text-white mb-3">
                  {stat.label}
                </h3>

                {/* Description */}
                <p className="relative z-10 text-white/70 font-poppins text-sm leading-relaxed">
                  {stat.description}
                </p>

                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 w-3 h-3 bg-gold-400 rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 w-2 h-2 bg-gold-400 rounded-full opacity-40 group-hover:opacity-80 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-white/80 font-poppins text-lg mb-6">
            Join thousands of satisfied customers who trust our  collections
          </p>
          <motion.button
            className="bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-500 hover:to-gold-700 text-white font-poppins font-bold px-8 py-4 rounded-2xl shadow-2xl shadow-gold-400/30 hover:shadow-gold-400/50 transition-all duration-300"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(212, 175, 55, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
          >
            Experience  Fashion
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;