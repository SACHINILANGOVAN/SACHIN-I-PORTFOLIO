"use client";

import { motion } from "motion/react";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";

const experiences = [
  {
    title: "Project Engineer",
    company: "Smart Controls",
    client: "JK Tyres",
    location: "Chennai, Tamil Nadu",
    period: "Jan 2026 - Present",
    type: "Current Role",
    responsibilities: [
      "Planning and coordinating deployment activities including back testing and production live testing for application releases",
      "Managing production environments, monitoring systems, and resolving technical issues in coordination with support teams",
      "Acting as primary point of contact between client stakeholders and internal teams for effective communication and issue tracking",
      "Scheduling deployment windows, coordinating with support engineers, ensuring minimal downtime during production releases",
      "Performing post-deployment validation, monitoring system stability, and ensuring successful delivery of releases",
    ],
  },
  {
    title: "L2 Junior Engineer",
    company: "Nusummit Technologies",
    client: "National Stock Exchange (NSE)",
    location: "Chennai, Tamil Nadu",
    period: "Aug 2022 - June 2025",
    type: "Full-time",
    responsibilities: [
      "Provided application support in Unix/Linux environments, ensuring system stability and performance for NSE production applications",
      "Monitored applications and infrastructure using ITRS for real-time monitoring, proactively identifying and addressing incidents",
      "Managed job scheduling and automation using Control-M and CRONS, ensuring smooth execution of scheduled tasks",
      "Created and maintained reports using Power BI, sending critical reports to SEBI and business units",
      "Performed system performance tuning by analyzing logs, resource usage, and memory management techniques",
      "Managed users, groups, and permissions in Unix systems to ensure appropriate access and security settings",
      "Used VI editor to modify and edit shell scripts, configuration files, and XML files for application optimization",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-20 px-4 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4">Experience</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#7C3AED] to-[#9333EA] mx-auto" />
        </motion.div>

        <div className="relative">
          {/* Timeline line - fixed positioning */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#7C3AED] to-[#9333EA] hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative md:ml-20"
              >
                {/* Timeline dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.2 + 0.2 }}
                  className="absolute -left-[82px] top-8 w-5 h-5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#9333EA] border-4 border-background hidden md:block z-10"
                />

                {/* Content */}
                <div className="glass-strong rounded-2xl p-6 md:p-8 hover:shadow-[0_0_30px_rgba(124,58,237,0.2)] transition-all">
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className="p-3 bg-gradient-to-br from-[#7C3AED]/20 to-[#9333EA]/20 rounded-xl w-fit"
                      >
                        <Briefcase className="w-6 h-6 text-[#9333EA]" />
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="text-xl md:text-2xl mb-1">{exp.title}</h3>
                        <p className="text-[#9333EA]">{exp.company}</p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-wrap">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </div>
                      <span className="px-3 py-1 bg-gradient-to-r from-[#7C3AED]/20 to-[#9333EA]/20 border border-[#7C3AED]/30 rounded-full text-xs w-fit">
                        {exp.type}
                      </span>
                    </div>

                    <div className="space-y-3">
                      {exp.responsibilities.map((highlight, hIndex) => (
                        <motion.div
                          key={hIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + hIndex * 0.05 }}
                          className="flex items-start gap-3 group/item"
                        >
                          <CheckCircle2 className="w-5 h-5 text-[#9333EA] mt-0.5 flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                          <p className="text-muted-foreground text-sm leading-relaxed">{highlight}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}