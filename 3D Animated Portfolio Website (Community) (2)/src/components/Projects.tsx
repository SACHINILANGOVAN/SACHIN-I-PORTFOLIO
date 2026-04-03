"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { ExternalLink, GanttChart, Monitor, Cloud, Layers2 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import ganttChartImage from "figma:asset/bf8c9dfdec107a30d280aaa27b0e3838d449aee1.png";
import ueSimulatorImage from "figma:asset/e71b8ea74203e84f9aec6306785a76cd325ee445.png";
import ngdsImage from "figma:asset/545f08a5586c9adee8313c31e4a92b8614ec707e.png";
import designSystemImage from "figma:asset/6b4823511cb2030e969e6a21ba570ddb85caa9dc.png";

const projects = [
  {
    title: "NSE Production Monitoring System",
    icon: Monitor,
    image: ueSimulatorImage,
    description:
      "Implemented comprehensive monitoring solution for National Stock Exchange production applications using ITRS and Control-M. Achieved 99.9% system uptime through proactive incident management and automated alert systems.",
    tags: ["ITRS", "Control-M", "Production Support", "Monitoring"],
  },
  {
    title: "SEBI Reporting Dashboard",
    icon: GanttChart,
    image: ganttChartImage,
    description:
      "Designed and developed Power BI reporting dashboard for SEBI compliance reports. Automated data extraction from PostgreSQL databases and streamlined report generation process, reducing manual effort by 60%.",
    tags: ["Power BI", "SQL", "Reporting", "Automation"],
  },
  {
    title: "JK Tyres Deployment Management",
    icon: Cloud,
    image: ngdsImage,
    description:
      "Coordinated deployment activities for JK Tyres production environments. Managed release schedules, conducted back testing and live production testing, ensuring zero-downtime deployments across multiple industrial systems.",
    tags: ["Project Management", "SCADA", "Deployment", "Coordination"],
  },
  {
    title: "Unix System Performance Optimization",
    icon: Layers2,
    image: designSystemImage,
    description:
      "Led system performance tuning initiatives across Unix/Linux environments. Optimized resource usage, implemented efficient batch job scheduling, and reduced system response times by 40% through strategic script modifications.",
    tags: ["Unix/Linux", "Performance Tuning", "Shell Scripting", "Optimization"],
  },
];

const heuristicClients = ["National Stock Exchange", "SEBI", "Securities Trading Platform"];
const clients = ["Nusummit Technologies", "Smart Controls", "JK Tyres", "NSE Mumbai", "Chennai Operations"];

export function Projects() {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  return (
    <section id="projects" className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4">Projects & Case Studies</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#7C3AED] to-[#9333EA] mx-auto" />
        </motion.div>

        {/* Desktop View - Grid */}
        <div className="hidden md:grid md:grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-16">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative glass-strong rounded-2xl overflow-hidden group cursor-pointer h-[450px] lg:h-[500px] xl:h-[550px]"
              >
                <div className="relative h-full">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-contain bg-[#050814]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-[#050814]/80 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-gradient-to-br from-[#7C3AED]/40 to-[#9333EA]/40 rounded-lg">
                        <Icon className="w-6 h-6 text-[#9333EA]" />
                      </div>
                      <h3 className="text-xl lg:text-2xl">{project.title}</h3>
                    </div>
                    <p className="text-sm lg:text-base text-[#9CA3AF] mb-4 leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-gradient-to-r from-[#7C3AED]/20 to-[#9333EA]/20 border border-[#7C3AED]/30 rounded-full text-xs lg:text-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile View - Cards */}
        <div className="md:hidden grid grid-cols-1 gap-6 mb-16">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-strong rounded-2xl p-6"
              >
                <div className="space-y-4">
                  <div className="relative h-48 rounded-xl overflow-hidden bg-[#050814]">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-gradient-to-br from-[#7C3AED]/40 to-[#9333EA]/40 rounded-lg">
                        <Icon className="w-6 h-6 text-[#9333EA]" />
                      </div>
                      <h3 className="text-xl">{project.title}</h3>
                    </div>
                    <p className="text-sm text-[#9CA3AF] leading-relaxed mb-4">
                      {project.description}
                    </p>
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 bg-gradient-to-r from-[#7C3AED]/20 to-[#9333EA]/20 border border-[#7C3AED]/30 rounded-full text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button className="flex items-center justify-center gap-2 w-full mt-4 py-3 bg-gradient-to-r from-[#7C3AED] to-[#9333EA] rounded-xl hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-all">
                      View Case Study
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Heuristic Evaluation */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-strong rounded-2xl p-6 sm:p-8 mb-8"
        >
          <h3 className="text-xl sm:text-2xl mb-4 text-[#9333EA]">Heuristic Evaluation Projects</h3>
          <p className="text-[#9CA3AF] mb-4 text-sm sm:text-base">
            Conducted comprehensive heuristic analyses for leading technology companies:
          </p>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {heuristicClients.map((client, i) => (
              <motion.span
                key={client}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-[#7C3AED]/20 to-[#9333EA]/20 border border-[#7C3AED]/30 rounded-full text-xs sm:text-sm"
              >
                {client}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Clients */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-strong rounded-2xl p-6 sm:p-8"
        >
          <h3 className="text-xl sm:text-2xl mb-6 text-[#9333EA] text-center">Clients I've Worked With</h3>
          <div className="flex flex-wrap gap-3 sm:gap-4 justify-center">
            {clients.map((client, i) => (
              <motion.div
                key={client}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="px-4 sm:px-6 py-2 sm:py-3 glass rounded-xl border-2 border-[#7C3AED]/30 hover:border-[#7C3AED] transition-all text-sm sm:text-base"
              >
                {client}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}