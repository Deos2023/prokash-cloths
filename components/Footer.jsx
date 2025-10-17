"use client";
import { Heart } from "lucide-react";
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-900 text-primary-500 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-2xl font-playfair font-bold text-gold-400">
              PROKASH CLOTHES
            </h3>
            <p className="font-poppins text-gray-500 mt-2">
              Premium Used Clothing Store
            </p>
          </div>
          
          <div className="text-center md:text-right">
            <p className="font-poppins text-gray-700">
              &copy; {currentYear} PROKASH CLOTHES. All rights reserved. <Heart className="inline-block w-4 h-4 text-amber-600" /> Developed & Maintained by <span className="text-amber-500 font-semibold">Digital Exposure Online Services</span>.
            </p>
            <p className="font-poppins text-gray-500 text-sm mt-1">
              Crafted with excellence in Kolkata
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;