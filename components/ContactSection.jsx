"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, Star } from "lucide-react";

const ContactSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, threshold: 0.2 });
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: ""
    });

    const contactInfo = [
        {
            icon: MapPin,
            label: "Store Address",
            value: "86 Rajdanga Main Road, Chakraborty Para, Kolkata, West Bengal, 700107",
            description: "Located in the heart of Kolkata, easily accessible from all parts of the city"
        },
        {
            icon: Phone,
            label: "Call Us Now",
            value: "+91 90076 67061",
            description: "Available for inquiries, appointments, and fashion consultations"
        },
        {
            icon: Mail,
            label: "Email Us",
            value: "gorabaprokash@gmail.com",
            description: "Send us your queries and we'll respond within 24 hours"
        },
        {
            icon: Clock,
            label: "Store Hours",
            value: "7:00 AM – 11:30 PM",
            description: "Open daily including weekends and holidays"
        },
    ];

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // WhatsApp number
        const whatsappNumber = "919007667061"; // Remove + and spaces

        // Create the message
        const message = `Hello PROKASH CLOTHES!%0A%0A*New Inquiry Received*%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Email:* ${formData.email}%0A*Message:* ${formData.message}%0A%0AI'm interested in your  clothing collection and would like to know more.`;

        // Create WhatsApp URL
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

        // Open WhatsApp
        window.open(whatsappUrl, '_blank');

        // Reset form
        setFormData({
            name: "",
            email: "",
            phone: "",
            message: ""
        });

        // Optional: Show success message
        alert("Redirecting to WhatsApp... Please send the pre-filled message to connect with us!");


    };

    return (
        <section id="contact" ref={ref} className="section-padding bg-gradient-to-br from-gray-25 to-white relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute inset-0">
                <div className="absolute top-0 left-0 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary-500/5 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gold-400/3 rounded-full blur-2xl"></div>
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
                        <MessageCircle className="w-8 h-8 text-amber-600" />
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-primary-700 mb-4">
                        Visit Our <span className="text-gold-400">Store</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-gold-400 to-gold-600 mx-auto mb-6 rounded-full"></div>
                    <p className="text-xl text-gray-600 font-poppins max-w-3xl mx-auto">
                        Experience  fashion in person. Visit our Kolkata store for personalized styling and discover exclusive collections.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 mb-16">
                    {/* Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="space-y-6"
                    >
                        <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl p-8 text-primary-500 shadow-2xl">
                            <h3 className="text-2xl font-playfair font-bold mb-6 text-center">Get In Touch</h3>
                            <div className="space-y-6">
                                {contactInfo.map((item, index) => (
                                    <motion.div
                                        key={item.label}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                        transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                                        className="flex items-start space-x-4 group cursor-pointer"
                                        whileHover={{ x: 5 }}
                                    >
                                        <div className="bg-gold-400 p-3 rounded-2xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                            <item.icon className="w-6 h-6 text-amber-600" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-poppins font-bold text-lg mb-1 text-primary-500">
                                                {item.label}
                                            </h3>
                                            <p className="font-poppins text-gray-600 text-lg font-semibold mb-1">
                                                {item.value}
                                            </p>
                                            <p className="font-poppins text-gray-400 text-sm">
                                                {item.description}
                                            </p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Quick Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                            transition={{ duration: 0.8, delay: 0.9 }}
                            className="bg-white rounded-3xl p-8 shadow-2xl shadow-primary-900/10 border border-gray-100"
                        >
                            <h3 className="text-2xl font-playfair font-bold text-primary-700 mb-6 text-center">
                                Quick Inquiry
                            </h3>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="Your Name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-poppins focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all duration-300"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <input
                                            type="tel"
                                            name="phone"
                                            placeholder="Phone Number"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-poppins focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all duration-300"
                                            required
                                        />
                                    </div>
                                </div>
                                <div>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Email Address"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-poppins focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all duration-300"
                                        required
                                    />
                                </div>
                                <div>
                                    <textarea
                                        name="message"
                                        placeholder="Your Message or Inquiry..."
                                        rows="4"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-poppins focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all duration-300 resize-none"
                                        required
                                    ></textarea>
                                </div>
                                <motion.button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-500 hover:to-gold-700 text-primary-500 font-poppins font-bold py-4 rounded-2xl shadow-lg shadow-gold-400/30 hover:shadow-gold-400/50 transition-all duration-300 flex items-center justify-center space-x-2"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <Send className="w-5 h-5" />
                                    <span>Send Message</span>
                                </motion.button>
                            </form>
                        </motion.div>
                    </motion.div>

                    {/* Google Maps */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="space-y-6"
                    >
                        {/* Map Container */}
                        <div className="bg-white rounded-3xl shadow-2xl shadow-primary-900/10 border border-gray-100 overflow-hidden">
                            <div className="h-96 md:h-[500px]">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3685.7174141834344!2d88.3929576!3d22.5147832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0271f499c5b63f%3A0x30e55f422324af15!2sProkash%20Clothes!5e0!3m2!1sen!2sin!4v1760614195531!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="rounded-3xl"
                                ></iframe>
                            </div>
                            <div className="p-6 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
                                <div className="flex items-center space-x-3">
                                    <MapPin className="w-6 h-6 text-gold-400" />
                                    <div>
                                        <h3 className="font-playfair font-bold text-lg text-gray-900">PROKASH CLOTHES</h3>
                                        <p className="font-poppins text-gray-700">86 Rajdanga Main Road, Kolkata</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Store Features */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="grid grid-cols-2 gap-4"
                        >
                            {[
                                { label: "Free Parking", icon: "🅿️" },
                                { label: "AC Showroom", icon: "❄️" },
                                { label: "Fitting Rooms", icon: "👔" },
                                { label: "Expert Styling", icon: "⭐" }
                            ].map((feature, index) => (
                                <motion.div
                                    key={feature.label}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                                    transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                                    className="bg-white rounded-2xl p-4 text-center shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group"
                                    whileHover={{ y: -5 }}
                                >
                                    <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-300">
                                        {feature.icon}
                                    </div>
                                    <div className="font-poppins font-semibold text-gray-800 text-sm">
                                        {feature.label}
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>

                {/* CTA Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="bg-gradient-to-r from-gold-400 to-gold-600 rounded-3xl p-8 text-center text-primary shadow-2xl shadow-gold-400/30"
                >
                    <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
                        <div className="text-left">
                            <h3 className="text-2xl font-playfair font-bold mb-2">
                                Ready to Transform Your Wardrobe?
                            </h3>
                            <p className="font-poppins text-primary-300">
                                Visit us today and experience the PROKASH difference
                            </p>
                        </div>
                        <motion.button
                            className="bg-white text-green-600 hover:bg-primary-600 hover:text-yellow-500 font-poppins font-bold px-8 py-4 rounded-2xl shadow-lg transition-all duration-300 flex items-center space-x-2"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => window.open('https://maps.google.com/?q=86+Rajdanga+Main+Road,+Kolkata', '_blank')}
                        >
                            <MapPin className="w-5 h-5" />
                            <span>Get Directions</span>
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ContactSection;