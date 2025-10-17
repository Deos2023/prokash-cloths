"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MapPin, Star, ShoppingBag } from "lucide-react";

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeItem, setActiveItem] = useState("Home");

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Collection", href: "#collection" },
        { name: "Testimonials", href: "#testimonials" },
        { name: "Contact", href: "#contact" },
    ];

    const scrollToSection = (href, name) => {
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
        setActiveItem(name);
        setIsMobileMenuOpen(false);
    };

    return (
        <>
            {/* Premium Top Bar */}
            {/* <motion.div 
        className="bg-gradient-to-r from-primary-900 via-primary-700 to-primary-900 text-black py-3 px-4 relative overflow-hidden"
        initial={{ y: -50 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      > */}
            {/* Animated Background Pattern */}
            {/* <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[length:20px_20px]"></div>
        </div>
        
        <div className="container mx-auto max-w-7xl flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0 relative z-10">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 group cursor-pointer">
              <div className="bg-gold-400 p-1 rounded-full group-hover:scale-110 transition-transform duration-300">
                <Phone className="w-3 h-3 text-white" />
              </div>
              <span className="font-poppins text-sm font-medium group-hover:text-gold-300 transition-colors">9007667061</span>
            </div>
            <div className="hidden md:flex items-center space-x-2 group cursor-pointer">
              <div className="bg-gold-400 p-1 rounded-full group-hover:scale-110 transition-transform duration-300">
                <MapPin className="w-3 h-3 text-white" />
              </div>
              <span className="font-poppins text-sm font-medium group-hover:text-gold-300 transition-colors">Kolkata</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1 bg-gold-400/20 px-3 py-1 rounded-full border border-gold-400/30">
              <Star className="w-3 h-3 text-gold-400 fill-current" />
              <span className="font-poppins text-gold-300 text-sm font-medium">Premium Collection</span>
            </div>
            <div className="text-gold-300 font-poppins text-sm font-medium bg-white/10 px-3 py-1 rounded-full">
              7am - 11:30pm
            </div>
          </div>
        </div>
      </motion.div> */}

            {/* Stunning Main Navigation */}
            <motion.nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                        ? "bg-white/98 backdrop-blur-xl shadow-2xl shadow-primary-900/20 py-2 border-b border-white/20"
                        : "bg-transparent py-4"
                    }`}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            >
                {/* Background Glow Effect */}
                {!isScrolled && (
                    <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-transparent pointer-events-none"></div>
                )}

                <div className="container mx-auto max-w-7xl px-6">
                    <div className="flex justify-between items-center">
                        {/* Premium Logo */}
                        <motion.div
                            className="flex items-center space-x-4 group cursor-pointer"
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 400 }}
                            onClick={() => scrollToSection("#home", "Home")}
                        >
                            <div className="relative">
                                <div className="w-14 h-14 bg-gradient-to-br from-gold-400 to-gold-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-gold-400/30 group-hover:shadow-gold-400/50 transition-all duration-500">
                                    <ShoppingBag className="w-7 h-7 text-primary-500" />
                                </div>
                                {/* Shine Effect */}
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                            </div>
                            <div className="flex flex-col">
                                <motion.h1
                                    className={`font-playfair font-bold text-2xl tracking-wide ${isScrolled ? "text-primary-700" : "text-primary-500"
                                        }`}
                                    whileHover={{ x: 5 }}
                                >
                                    PROKASH
                                </motion.h1>
                                <p
                                    className={`font-poppins text-xs tracking-widest ${isScrolled ? "text-gold-600 font-semibold" : "text-gold-300"
                                        } uppercase`}
                                >
                                    Premium Clothes
                                </p>
                            </div>
                        </motion.div>

                        {/* Desktop Navigation - Premium Style */}
                        <div className="hidden lg:flex items-center space-x-1 bg-white/10 backdrop-blur-sm rounded-2xl p-1 border border-white/20">
                            {navItems.map((item, index) => (
                                <motion.button
                                    key={item.name}
                                    onClick={() => scrollToSection(item.href, item.name)}
                                    className={`relative px-6 py-3 rounded-xl font-poppins font-semibold text-sm tracking-wide transition-all duration-300 ${activeItem === item.name
                                            ? "text-primary-500 bg-gradient-to-r from-gold-400 to-gold-600 shadow-lg shadow-gold-400/30"
                                            : isScrolled
                                                ? "text-gray-700 hover:text-primary-600 hover:bg-white/50"
                                                : "text-white hover:text-gold-300 hover:bg-white/10"
                                        }`}
                                    whileHover={{ y: -2, scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                >
                                    {item.name}
                                    {activeItem === item.name && (
                                        <motion.div
                                            className="absolute inset-0 rounded-xl bg-gradient-to-r from-gold-400 to-gold-600 -z-10"
                                            layoutId="activeNavItem"
                                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                        />
                                    )}
                                </motion.button>
                            ))}
                        </div>

                        {/* CTA Button */}
                        <motion.button
                            onClick={() => scrollToSection("#contact", "Contact")}
                            className={`hidden md:flex items-center space-x-2 font-poppins font-bold px-8 py-3 rounded-2xl shadow-2xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm ${isScrolled
                                    ? "bg-primary-500 hover:bg-primary-600 text-primary-500 shadow-primary-500/30 hover:shadow-primary-600/50 border border-primary-400/30"
                                    : "bg-white/10 hover:bg-white/20 text-white border border-white/20 shadow-white/20 hover:shadow-gold-400/30"
                                }`}
                            whileHover={{
                                scale: 1.05,
                                boxShadow: isScrolled
                                    ? "0 20px 40px rgba(86, 9, 65, 0.4)"
                                    : "0 20px 40px rgba(255, 255, 255, 0.2)"
                            }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                        >
                            <MapPin className="w-4 h-4" />
                            <span>Visit Store</span>
                        </motion.button>

                        {/* Mobile Menu Button */}
                        <motion.button
                            className={`lg:hidden p-3 rounded-2xl transition-all duration-300 ${isScrolled
                                    ? "bg-gray-100 hover:bg-gray-200 text-primary-700"
                                    : "bg-white/10 hover:bg-white/20 text-primary-400 backdrop-blur-sm"
                                }`}
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </motion.button>
                    </div>
                </div>

                {/* Premium Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            className="lg:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl shadow-2xl border-t border-white/20"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.4, type: "spring" }}
                        >
                            <div className="container mx-auto px-6 py-6">
                                <div className="flex flex-col space-y-2">
                                    {navItems.map((item, index) => (
                                        <motion.button
                                            key={item.name}
                                            onClick={() => scrollToSection(item.href, item.name)}
                                            className={`text-left px-6 py-4 rounded-2xl font-poppins font-semibold text-lg transition-all duration-300 ${activeItem === item.name
                                                    ? "bg-gradient-to-r from-gold-400 to-gold-600 text-white shadow-lg"
                                                    : "text-gray-700 hover:bg-gray-100"
                                                }`}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.4, delay: index * 0.1 }}
                                            whileHover={{ x: 10 }}
                                        >
                                            {item.name}
                                        </motion.button>
                                    ))}
                                    <motion.button
                                        onClick={() => scrollToSection("#contact", "Contact")}
                                        className="bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-500 hover:to-gold-700 text-white font-poppins font-bold px-6 py-4 rounded-2xl text-center mt-4 shadow-lg flex items-center justify-center space-x-2"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4, delay: 0.5 }}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <MapPin className="w-5 h-5" />
                                        <span>Visit Store</span>
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>
        </>
    );
};

export default Navbar;