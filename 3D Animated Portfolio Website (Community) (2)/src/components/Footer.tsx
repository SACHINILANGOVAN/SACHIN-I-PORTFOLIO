"use client";

import { motion } from "motion/react";
import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-[#1F2937]">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#9CA3AF] text-sm sm:text-base mb-4">
            &copy; {new Date().getFullYear()} Sachin I. All rights reserved.
          </p>
          <p className="text-[#9CA3AF] text-xs sm:text-sm">
            Crafted with passion and dedication | Project Engineer
          </p>
        </motion.div>
      </div>
    </footer>
  );
}