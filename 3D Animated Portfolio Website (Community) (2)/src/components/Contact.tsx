"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Send, Mail, Linkedin, Phone, Check } from "lucide-react";
import { MapPin, Github } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 px-4 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4">Get In Touch</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#7C3AED] to-[#9333EA] mx-auto mb-4" />
          <p className="text-[#9CA3AF] max-w-2xl mx-auto text-sm sm:text-base">
            Have a project in mind or want to collaborate? I'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-strong rounded-2xl p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm mb-2 text-[#9CA3AF]">
                  Your Name
                </label>
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50 transition-all"
                  placeholder="Sachin"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm mb-2 text-[#9CA3AF]">
                  Your Email
                </label>
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50 transition-all"
                  placeholder="sachin@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm mb-2 text-[#9CA3AF]">
                  Your Message
                </label>
                <motion.textarea
                  whileFocus={{ scale: 1.02 }}
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50 transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-[#7C3AED] to-[#9333EA] rounded-xl flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Check className="w-5 h-5" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 sm:space-y-8"
          >
            <div className="glass-strong rounded-2xl p-6 sm:p-8 space-y-4 sm:space-y-6">
              <h3 className="text-xl sm:text-2xl mb-4 text-[#9333EA]">Let&apos;s Connect</h3>
              <a
                href="mailto:Sachinilangovan2001@gmail.com"
                className="flex items-center gap-3 sm:gap-4 hover:text-[#9333EA] transition-colors group"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  className="p-2 sm:p-3 bg-gradient-to-br from-[#7C3AED]/20 to-[#9333EA]/20 rounded-xl group-hover:from-[#7C3AED]/40 group-hover:to-[#9333EA]/40 transition-all"
                >
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                </motion.div>
                <span className="text-sm sm:text-base break-all">Sachinilangovan2001@gmail.com</span>
              </a>
              <a
                href="tel:+919361165119"
                className="flex items-center gap-3 sm:gap-4 hover:text-[#9333EA] transition-colors group"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  className="p-2 sm:p-3 bg-gradient-to-br from-[#7C3AED]/20 to-[#9333EA]/20 rounded-xl group-hover:from-[#7C3AED]/40 group-hover:to-[#9333EA]/40 transition-all"
                >
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
                </motion.div>
                <span className="text-sm sm:text-base">+91 93611 65119 & +91 95972 88925 </span>
              </a>
              <div className="flex items-center gap-3 sm:gap-4 text-[#9CA3AF]">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  className="p-2 sm:p-3 bg-gradient-to-br from-[#7C3AED]/20 to-[#9333EA]/20 rounded-xl"
                >
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
                </motion.div>
                <span className="text-sm sm:text-base">Chennai, Tamil Nadu, India</span>
              </div>
            </div>

            <div className="glass-strong rounded-2xl p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl mb-6 text-[#9333EA]">Connect With Me</h3>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                <motion.a
                  href="https://www.linkedin.com/in/sachin-i-25aa99207?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="p-3 sm:p-4 bg-gradient-to-br from-[#7C3AED]/20 to-[#9333EA]/20 rounded-xl hover:from-[#7C3AED]/40 hover:to-[#9333EA]/40 transition-all"
                >
                  <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
                </motion.a>
                <motion.a
                  href="https://github.com/SACHINILANGOVAN"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="p-3 sm:p-4 bg-gradient-to-br from-[#7C3AED]/20 to-[#9333EA]/20 rounded-xl hover:from-[#7C3AED]/40 hover:to-[#9333EA]/40 transition-all"
                >
                  <Github className="w-5 h-5 sm:w-6 sm:h-6" />
                </motion.a>
                <motion.a
                  href="mailto:Sachinilangovan2001@gmail.com"
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="p-3 sm:p-4 bg-gradient-to-br from-[#7C3AED]/20 to-[#9333EA]/20 rounded-xl hover:from-[#7C3AED]/40 hover:to-[#9333EA]/40 transition-all"
                >
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}