"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star, Heart, ShoppingBag, Filter, ChevronDown, Search } from "lucide-react";
import Image from "next/image";

const Collection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const [activeCategory, setActiveCategory] = useState("all");
  const [hoveredItem, setHoveredItem] = useState(null);

  const categories = [
    { id: "all", name: "All Collections", count: 56 },
    { id: "formal", name: "Formal Wear", count: 18 },
    { id: "casual", name: "Casual Wear", count: 22 },
    { id: "designer", name: "Designer Pieces", count: 12 },
    { id: "western", name: "Western Wear", count: 16 },
    { id: "traditional", name: "Traditional", count: 8 },
  ];

  const collections = [
    {
      id: 1,
      title: "Traditional Silk Sarees",
      category: "formal",
      price: "₹1,299",
      originalPrice: "₹4,999",
      discount: "74% OFF",
      brand: "Kanchipuram",
      condition: "Like New",
      rating: 4.9,
      image: "/cloth (5).jpeg",
      featured: true
    },
    {
      id: 2,
      title: "Traditional Silk Sarees",
      category: "designer",
      price: "₹2,499",
      originalPrice: "₹12,999",
      discount: "80% OFF",
      brand: "Kanchipuram",
      condition: "Excellent",
      rating: 5.0,
      image: "/cloth (6).jpeg",
      featured: true
    },
    {
      id: 3,
      title: "Traditional Silk Sarees",
      category: "casual",
      price: "₹799",
      originalPrice: "₹2,499",
      discount: "68% OFF",
      brand: "Kanchipuram",
      condition: "Very Good",
      rating: 4.7,
      image: "/cloth (7).jpeg"
    },
    {
      id: 4,
      title: "Traditional Silk Sarees",
      category: "western",
      price: "₹1,599",
      originalPrice: "₹5,999",
      discount: "73% OFF",
      brand: "Kanchipuram",
      condition: "Like New",
      rating: 4.8,
      image: "/cloth (8).jpeg"
    },
    {
      id: 5,
      title: "Traditional Silk Sarees",
      category: "traditional",
      price: "₹3,999",
      originalPrice: "₹15,999",
      discount: "75% OFF",
      brand: "Kanchipuram",
      condition: "Excellent",
      rating: 4.9,
      image: "/cloth (9).jpeg",
      featured: true
    },
    {
      id: 6,
      title: "Traditional Silk Sarees",
      category: "formal",
      price: "₹899",
      originalPrice: "₹3,499",
      discount: "74% OFF",
      brand: "Kanchipuram",
      condition: "Very Good",
      rating: 4.6,
      image: "/cloth (10).jpeg"
    },
    {
      id: 7,
      title: "Traditional Silk Sarees",
      category: "designer",
      price: "₹1,799",
      originalPrice: "₹6,999",
      discount: "74% OFF",
      brand: "Kanchipuram",
      condition: "Like New",
      rating: 4.8,
      image: "/cloth (11).jpeg"
    },
    {
      id: 8,
      title: "Traditional Silk Sarees",
      category: "casual",
      price: "₹499",
      originalPrice: "₹1,999",
      discount: "75% OFF",
      brand: "Kanchipuram",
      condition: "Good",
      rating: 4.5,
      image: "/cloth (12).jpeg"
    },
    {
      id: 9,
      title: "Traditional Silk Sarees",
      category: "western",
      price: "₹2,199",
      originalPrice: "₹8,999",
      discount: "75% OFF",
      brand: "Kanchipuram",
      condition: "Excellent",
      rating: 4.7,
      image: "/cloth (13).jpeg"
    }
  ];

  const filteredCollections = activeCategory === "all" 
    ? collections 
    : collections.filter(item => item.category === activeCategory);

  return (
    <section id="collection" ref={ref} className="section-padding bg-gradient-to-br from-gray-25 to-gray-50 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-gold-400/3 rounded-full blur-2xl"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-gold-400 to-gold-600 rounded-3xl mb-6 shadow-2xl shadow-gold-400/30"
          >
            <ShoppingBag className="w-8 h-8 text-amber-500" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-primary-700 mb-4">
            Curated <span className="text-gold-400">Collections</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-400 to-gold-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-poppins">
            Discover our handpicked selection of  pre-owned fashion. Each piece is carefully inspected, cleaned, and ready to elevate your style.
          </p>
        </motion.div>

        {/* Collection Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
        >
          {[
            { number: "500+", label: "Premium Items" },
            { number: "80+", label: "Top Brands" },
            { number: "95%", label: "Like New Condition" },
            { number: "74%", label: "Average Savings" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg border border-white/20"
            >
              <div className="text-2xl md:text-3xl font-playfair font-bold text-primary-700 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-poppins text-sm font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`relative px-6 py-3 rounded-2xl font-poppins font-semibold text-sm transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-gradient-to-r from-gold-400 to-gold-600 text-primary-500 shadow-lg shadow-gold-400/30"
                  : "bg-white/80 backdrop-blur-sm text-gray-700 hover:text-primary-600 hover:bg-white border border-gray-200"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
            >
              {category.name}
              <span className={`ml-2 text-xs ${
                activeCategory === category.id ? "text-gray-500" : "text-gray-500"
              }`}>
                ({category.count})
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Collection Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredCollections.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              onHoverStart={() => setHoveredItem(item.id)}
              onHoverEnd={() => setHoveredItem(null)}
              className={`group relative bg-white rounded-3xl shadow-2xl shadow-primary-900/10 border border-gray-100 overflow-hidden transition-all duration-500 ${
                item.featured ? 'ring-2 ring-gold-400' : ''
              }`}
            >
              {/* Featured Badge */}
              {item.featured && (
                <div className="absolute top-4 left-4 z-20 bg-gradient-to-r from-gold-400 to-gold-600 text-white px-3 py-1 rounded-full text-xs font-poppins font-bold shadow-lg">
                  FEATURED
                </div>
              )}

              {/* Wishlist Button */}
              <button className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg hover:bg-gold-400 hover:text-white transition-all duration-300 group-hover:scale-110">
                <Heart className="w-4 h-4" />
              </button>

              {/* Image Container */}
              <div className="relative h-80 overflow-hidden bg-gray-100">
                <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <div className="text-gray-400 text-lg font-playfair font-bold">
                    <Image src={item.image} alt={item.title} layout="fill" objectFit="cover" />
                  </div>
                </div>
                
                {/* Hover Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6`}>
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={hoveredItem === item.id ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    className="w-full bg-gold-400 hover:bg-gold-500 text-white font-poppins font-bold py-3 rounded-xl transition-all duration-300 transform hover:scale-105"
                  >
                    View Details
                  </motion.button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Brand & Condition */}
                <div className="flex justify-between items-start mb-3">
                  <div className="bg-primary-500/10 text-primary-600 font-poppins font-bold text-xs px-2 py-1 rounded">
                    {item.brand}
                  </div>
                  <div className="text-gray-500 font-poppins text-xs">
                    {item.condition}
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-playfair font-bold text-lg text-gray-800 mb-3 line-clamp-2 leading-tight">
                  {item.title}
                </h3>

                {/* Rating */}
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(item.rating)
                            ? 'text-gold-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-600 font-poppins text-sm font-medium">
                    {item.rating}
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-playfair font-bold text-primary-700">
                      {item.price}
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400 font-poppins text-sm line-through">
                        {item.originalPrice}
                      </span>
                      <span className="bg-green-500/20 text-green-600 font-poppins font-bold text-xs px-2 py-1 rounded">
                        {item.discount}
                      </span>
                    </div>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-gradient-to-r from-gold-400 to-gold-600 text-primary-500 p-3 rounded-xl shadow-lg hover:shadow-gold-400/30 transition-all duration-300"
                  >
                    <ShoppingBag className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-3xl p-8 md:p-12 text-primary-500 shadow-2xl shadow-primary-900/20">
            <h3 className="text-2xl md:text-3xl font-playfair font-bold mb-4">
              Can't Find What You're Looking For?
            </h3>
            <p className="text-gray-500 font-poppins text-lg mb-6 max-w-2xl mx-auto">
              Visit our store in Kolkata to explore our complete collection. Our fashion experts will help you find the perfect pieces for your style.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="bg-white text-primary-600 hover:bg-gold-400 hover:text-primary-500 font-poppins font-bold px-8 py-4 rounded-2xl shadow-2xl transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              >
                Visit Store
              </motion.button>
              <motion.button
                className="bg-transparent border-2 border-white text-gray-500 hover:bg-white hover:text-primary-600 font-poppins font-bold px-8 py-4 rounded-2xl transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Book Consultation
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Collection;