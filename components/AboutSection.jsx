"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary-700 mb-4">
            About PROKASH CLOTHES
          </h2>
          <div className="w-24 h-1 bg-gold-400 mx-auto mb-6"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-700 font-poppins leading-relaxed">
              Welcome to <span className="font-semibold text-primary-600">PROKASH CLOTHES</span>, 
              Kolkata&apos;s premier destination for used clothing. For over a decade, 
              we&apos;ve been serving fashion-conscious customers who appreciate quality, 
              sustainability, and exceptional value.
            </p>
            <p className="text-lg text-gray-700 font-poppins leading-relaxed">
              Our carefully curated collection features gently used clothing from top brands, 
              ensuring you get designer quality at affordable prices. Each piece is meticulously 
              inspected, cleaned, and prepared to meet our high standards.
            </p>
            <p className="text-lg text-gray-700 font-poppins leading-relaxed">
              Located in the heart of Kolkata, we&apos;re committed to sustainable fashion 
              while helping you build a wardrobe that reflects your unique style without 
              breaking the bank.
            </p>
          </motion.div>

          {/* Images Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <img
                src="/cloth (1).jpeg"
                alt="PROKASH CLOTHES Store Interior"
                className="w-full h-64 object-cover rounded-lg shadow-lg"
              />
              <img
                src="/cloth (2).jpeg"
                alt="Premium Clothing Collection"
                className="w-full h-48 object-cover rounded-lg shadow-lg"
              />
            </div>
            <div className="space-y-4 pt-8">
              <img
                src="/cloth (3).jpeg"
                alt="Fashion Collection"
                className="w-full h-48 object-cover rounded-lg shadow-lg"
              />
              <img
                src="/cloth (4).jpeg"
                alt="Store Display"
                className="w-full h-64 object-cover rounded-lg shadow-lg"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;