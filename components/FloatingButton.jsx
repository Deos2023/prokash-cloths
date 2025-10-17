"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle, X, MapPin, ShoppingBag } from "lucide-react";

const FloatingButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Hide when scrolling down, show when scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const quickActions = [
    {
      icon: Phone,
      label: "Call Now",
      action: () => window.open('tel:+919007667061'),
      color: "bg-green-600 hover:bg-green-700",
      description: "+91 90076 67061"
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      action: () => window.open('https://wa.me/919007667061?text=Hello%20PROKASH%20CLOTHES!%20I%20would%20like%20to%20know%20more%20about%20your%20premium%20collections.'),
      color: "bg-green-500 hover:bg-green-600",
      description: "Quick Chat"
    },
    {
      icon: MapPin,
      label: "Directions",
      action: () => window.open('https://maps.google.com/?q=86+Rajdanga+Main+Road,+Kolkata'),
      color: "bg-green-700 hover:bg-green-800",
      description: "Visit Store"
    },
    {
      icon: ShoppingBag,
      label: "Collections",
      action: () => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' }),
      color: "bg-green-400 hover:bg-green-500",
      description: "Browse Items"
    }
  ];

  return (
    <>
      {/* Main Floating Button */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className="fixed bottom-6 right-6 z-50"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {/* Quick Action Buttons */}
            <AnimatePresence>
              {isOpen && (
                <div className="absolute bottom-16 right-0 space-y-3 mb-4">
                  {quickActions.map((action, index) => (
                    <motion.div
                      key={action.label}
                      initial={{ opacity: 0, x: 50, scale: 0.8 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 50, scale: 0.8 }}
                      transition={{ 
                        duration: 0.3, 
                        delay: index * 0.1,
                        type: "spring",
                        stiffness: 300
                      }}
                      className="flex items-center justify-end space-x-3"
                    >
                      {/* Action Info */}
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-2xl shadow-black/20 border border-white/20"
                      >
                        <div className="text-right">
                          <div className="font-poppins font-bold text-green-700 text-sm">
                            {action.label}
                          </div>
                          <div className="font-poppins text-gray-600 text-xs">
                            {action.description}
                          </div>
                        </div>
                      </motion.div>

                      {/* Action Button */}
                      <motion.button
                        onClick={action.action}
                        className={`${action.color} text-white p-4 rounded-2xl shadow-2xl transition-all duration-300 flex items-center justify-center group relative`}
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <action.icon className="w-5 h-5" />
                        
                        {/* Pulse Effect */}
                        <div className="absolute inset-0 rounded-2xl bg-current opacity-20 animate-ping"></div>
                      </motion.button>
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>

            {/* Main Floating Action Button */}
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className={`${
                isOpen 
                  ? "bg-green-700 hover:bg-green-800" 
                  : "bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
              } text-white p-5 rounded-2xl shadow-2xl shadow-green-500/30 hover:shadow-green-500/50 transition-all duration-300 relative group`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{ 
                rotate: isOpen ? 45 : 0,
                boxShadow: isOpen 
                  ? "0 20px 40px rgba(5, 122, 85, 0.4)" 
                  : "0 20px 40px rgba(16, 185, 129, 0.4)"
              }}
            >
              {/* Animated Rings */}
              <div className="absolute inset-0 rounded-2xl border-2 border-current opacity-20 animate-pulse"></div>
              
              {/* Icon */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={isOpen ? "close" : "chat"}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 180 }}
                  transition={{ duration: 0.3 }}
                >
                  {isOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <MessageCircle className="w-6 h-6" />
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Notification Badge */}
              {!isOpen && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white"
                >
                  <div className="w-full h-full bg-red-500 rounded-full animate-pulse"></div>
                </motion.div>
              )}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Mobile Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setIsOpen(false)}
            />
            
            {/* Desktop Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 hidden lg:block"
              onClick={() => setIsOpen(false)}
            />
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingButton;