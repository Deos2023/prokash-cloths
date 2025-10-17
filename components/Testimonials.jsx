"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight, Heart } from "lucide-react";

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [expandedTestimonials, setExpandedTestimonials] = useState(new Set());

  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "Fashion Blogger",
      event: "Seasonal Collection",
      comment: "PROKASH CLOTHES has completely transformed my wardrobe! The quality of their premium used clothing is exceptional. I found designer pieces at unbelievable prices. The curation is so thoughtful, and every item feels like it was personally selected for me. The team's attention to detail and customer service is unmatched in Kolkata.",
      rating: 5,
      image: "/customer1.jpg"
    },
    {
      id: 2,
      name: "Rahul Mehta",
      role: "Corporate Executive",
      event: "Business Attire",
      comment: "As someone who needs to maintain a professional wardrobe, PROKASH CLOTHES has been a game-changer. The quality of their formal wear rivals brand new items. I've built my entire work wardrobe from their collections. The fit, fabric quality, and style selection are absolutely premium. Highly recommended for professionals!",
      rating: 5,
      image: "/customer2.jpg"
    },
    {
      id: 3,
      name: "Ananya Patel",
      role: "College Student",
      event: "Casual Collection",
      comment: "I was skeptical about used clothing, but PROKASH changed my perspective completely! The clothes are in perfect condition, stylish, and affordable. I love their sustainable approach to fashion. The staff is incredibly helpful and helped me find pieces that match my style perfectly. My go-to place for trendy fashion now!",
      rating: 4,
      image: "/customer3.jpg"
    },
    {
      id: 4,
      name: "Mr. & Mrs. Kapoor",
      role: "Regular Customers",
      event: "Family Shopping",
      comment: "We've been shopping at PROKASH CLOTHES for over 3 years now. The consistency in quality and service is remarkable. From casual wear to occasional outfits, they have everything. The owners are wonderful people who genuinely care about their customers. It feels like shopping with family rather than a store.",
      rating: 5,
      image: "/customer4.jpg"
    },
    {
      id: 5,
      name: "Dr. S. Chatterjee",
      role: "Medical Professional",
      event: "Formal Collection",
      comment: "The collection at PROKASH is truly impressive. I found authentic designer pieces that were maintained impeccably. The store is well-organized, clean, and the staff is knowledgeable. They understand fashion and help you make the right choices. A premium experience from start to finish.",
      rating: 5,
      image: "/customer5.jpg"
    }
  ];

  const toggleTestimonial = (id) => {
    setExpandedTestimonials(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section ref={ref} className="section-padding bg-gradient-to-br from-gray-50 to-white relative overflow-hidden " >
        <div className="absolute inset-0">
    {/* Parallax Background Image */}
    <div 
      className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed opacity-30"
      style={{ backgroundImage: "url('/hero2.jpg')" }}
    />
    
    {/* Soft overlay to control contrast */}
    <div className="absolute inset-0 bg-gradient-to-br from-gray-50/70 to-white/70" />
  </div>

      {/* Background Decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-72 h-72 bg-gold-400/5 rounded-full blur-3xl " ></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gold-400/3 rounded-full blur-2xl"></div>
      </div>
      <div style={{backgroundImage: "url('/hero2.jpg')", backgroundSize: "cover", backgroundPosition: "center"}} className=" opacity-60 bg-fixed bg-no-repeat">
      <div className="container-custom relative z-10 " >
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
            <Heart className="w-8 h-8 text-amber-500 fill-current" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-primary-700 mb-4">
            Loved by <span className="text-gold-400">Customers</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-400 to-gold-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-poppins">
            Discover why thousands of fashion-conscious individuals in Kolkata choose PROKASH CLOTHES for their premium fashion needs
          </p>
        </motion.div>

        {/* Main Testimonial Carousel */}
        <div className="max-w-6xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative bg-white rounded-3xl shadow-2xl shadow-primary-900/10 border border-gray-100 overflow-hidden"
          >
            {/* Quote Icon */}
            <div className="absolute top-8 left-8 text-gold-400/10">
              <Quote className="w-24 h-24" />
            </div>

            <div className="relative z-10 p-8 md:p-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col lg:flex-row items-center gap-8"
                >
                  {/* Customer Image */}
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-gold-400 to-gold-600 rounded-2xl p-1 shadow-2xl shadow-gold-400/30">
                        <div className="w-full h-full bg-gray-200 rounded-xl flex items-center justify-center">
                          <div className="text-gold-400 text-lg font-playfair font-bold">
                            {testimonials[currentTestimonial].name.split(' ').map(n => n[0]).join('')}
                          </div>
                        </div>
                      </div>
                      {/* Rating Badge */}
                      <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-2 shadow-lg border">
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-gold-400 fill-current" />
                          <span className="font-poppins font-bold text-sm text-gray-800">
                            {testimonials[currentTestimonial].rating}.0
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Testimonial Content */}
                  <div className="flex-1 text-center lg:text-left">
                    <div className="flex justify-center lg:justify-start mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < testimonials[currentTestimonial].rating
                              ? 'text-gold-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>

                    <blockquote className="text-lg md:text-xl text-gray-700 mb-6 font-poppins leading-relaxed italic">
                      "{testimonials[currentTestimonial].comment}"
                    </blockquote>

                    <div>
                      <div className="font-playfair font-bold text-xl text-primary-700 mb-1">
                        {testimonials[currentTestimonial].name}
                      </div>
                      <div className="text-gold-600 font-poppins font-semibold mb-1">
                        {testimonials[currentTestimonial].role}
                      </div>
                      <div className="text-gray-500 font-poppins text-sm">
                        {testimonials[currentTestimonial].event}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white backdrop-blur-sm border border-gray-200 rounded-2xl p-3 transition-all duration-300 group shadow-lg"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600 group-hover:text-gold-400 transition-colors" />
            </button>
            
            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white backdrop-blur-sm border border-gray-200 rounded-2xl p-3 transition-all duration-300 group shadow-lg"
            >
              <ChevronRight className="w-6 h-6 text-gray-600 group-hover:text-gold-400 transition-colors" />
            </button>

            {/* Dots Indicator */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentTestimonial
                      ? "bg-gold-400 w-6"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Additional Testimonials Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white rounded-2xl p-6 shadow-xl shadow-primary-900/5 border border-gray-100 hover:shadow-2xl hover:shadow-primary-900/10 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-600 rounded-xl flex items-center justify-center text-primary-900 font-playfair font-bold text-sm">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-playfair font-bold text-primary-700">
                      {testimonial.name}
                    </div>
                    <div className="text-gold-600 font-poppins text-sm font-semibold">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonial.rating
                          ? 'text-gold-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <p className={`text-gray-600 font-poppins leading-relaxed ${
                  !expandedTestimonials.has(testimonial.id) && 'line-clamp-3'
                }`}>
                  "{testimonial.comment}"
                </p>
                
                {testimonial.comment.length > 150 && (
                  <button
                    onClick={() => toggleTestimonial(testimonial.id)}
                    className="text-gold-400 hover:text-gold-600 font-poppins font-semibold text-sm mt-2 transition-colors flex items-center space-x-1"
                  >
                    <span>{expandedTestimonials.has(testimonial.id) ? 'Read Less' : 'Read More'}</span>
                    <ChevronRight className={`w-3 h-3 transition-transform ${
                      expandedTestimonials.has(testimonial.id) ? 'rotate-90' : ''
                    }`} />
                  </button>
                )}
              </div>

              <div className="text-primary-600 font-poppins text-sm font-medium">
                {testimonial.event}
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
          <div className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-3xl p-8 md:p-12 text-primary-900 shadow-2xl shadow-primary-900/20">
            <h3 className="text-2xl md:text-3xl font-playfair font-bold mb-4">
              Ready to Experience Fashion?
            </h3>
            <p className="text-primary-500/80 font-poppins text-lg mb-6 max-w-2xl mx-auto">
              Join our community of satisfied customers and discover the perfect blend of quality, style, and value.
            </p>
            <motion.button
              className="bg-white text-primary-600 hover:bg-gold-400 hover:text-primary-500 font-poppins font-bold px-8 py-4 rounded-2xl shadow-2xl transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            >
              Visit Our Store Today
            </motion.button>
          </div>
        </motion.div>
      </div>
      </div>
    </section>
  );
};

export default Testimonials;