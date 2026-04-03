"use client";

import { motion } from "motion/react";
import profileImage from "figma:asset/6e0e2b476ccec5bceb64fc65a6fa8efab8e13270.png";

export function About() {
  const highlights = [
    "3+ years in Production Support, Application support & Monitoring",
    "Expert in SQL,Linux, Control-M & ITRS",
    "Incident Management & System Performance Tuning, Proven ability to troubleshoot complex issues, ensure system stability, and minimize downtime",
    "Experienced in working with cross-functional teams and client stakeholders to deliver reliable and efficient solutions",
  ];

  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#7C3AED] to-[#9333EA] mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-6 sm:p-8 space-y-4 sm:space-y-6"
          >
            <p className="text-[#9CA3AF] text-base sm:text-lg leading-relaxed">
              IT professional with 3 years of experience as an L2 Junior Engineer at Nusummit Technologies supporting production 
              applications for the NSE (National Stock Exchange) client. Experienced in incident management, troubleshooting, and 
              maintaining system availability across Unix/Linux environments.
            </p>
            <p className="text-[#9CA3AF] text-base sm:text-lg leading-relaxed">
              Currently working as a Project Engineer at Smart Controls supporting JK Tyres operations. Responsible for planning 
              deployment activities including back testing and production live testing. Coordinating with support engineers, clients, 
              and internal teams to ensure smooth releases and timely issue resolution.
            </p>
            <p className="text-[#9CA3AF] text-base sm:text-lg leading-relaxed">
              Proficient in monitoring, troubleshooting, and technical support with expertise in SQL, PostgreSQL, ServiceNow, and 
              Jira ticketing systems. Expert in using Control-M and crons for job scheduling, ITRS for monitoring and performance 
              analysis, and leveraging automation tools for creating reports using Power BI.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4 md:space-y-6 order-1 md:order-2"
          >
            <div className="glass-strong rounded-2xl p-6 md:p-8">
              <h3 className="text-xl md:text-2xl mb-4 text-[#9333EA]">Key Highlights</h3>
              <div className="space-y-3">
                {highlights.map((highlight, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-2 h-2 bg-[#9333EA] rounded-full" />
                    <p className="text-[#9CA3AF] text-sm md:text-base">{highlight}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="glass-strong rounded-2xl p-6 md:p-8">
              <h3 className="text-xl md:text-2xl mb-4 text-[#9333EA]">Location</h3>
              <p className="text-[#9CA3AF] text-sm md:text-base">
                📍 Chennai, Tamil Nadu, India
              </p>
            </div>

            <div className="glass-strong rounded-2xl p-6 md:p-8">
              <h3 className="text-xl md:text-2xl mb-4 text-[#9333EA]">Core Competencies</h3>
              <div className="flex flex-wrap gap-2">
                {["Unix/Linux", "SQL/PostgreSQL", "Control-M", "ITRS", "Power BI", "Service Now", "SAP", "VI editor", "OPC logger"].map(
                  (skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ scale: 1.1 }}
                      className="px-3 md:px-4 py-1.5 md:py-2 bg-gradient-to-r from-[#7C3AED]/20 to-[#9333EA]/20 border border-[#7C3AED]/30 rounded-full text-xs md:text-sm"
                    >
                      {skill}
                    </motion.span>
                  )
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}