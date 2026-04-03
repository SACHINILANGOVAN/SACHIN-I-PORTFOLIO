"use client";

import { motion } from "motion/react";
import { GraduationCap, Award, BookOpen } from "lucide-react";

const education = [
  {
    degree: "B.E in Electronics and Communication Engineering",
    institution: "RMD Engineering College",
    location: "Kavaraipettai, Chennai",
    year: "2018 - 2022",
    description: "Specialized in Electronics and Communication Engineering with focus on embedded systems and communication technologies.",
  },
  {
    degree: "Higher Secondary Education",
    institution: "Gnana Vidhyalaya Mat HR Sec School",
    location: "Thiruvallur",
    year: "2018",
    description: "Completed higher secondary education with strong foundation in science and mathematics.",
  },
  {
    degree: "Secondary Education",
    institution: "Gnana Vidhyalaya Mat HR Sec School",
    location: "Thiruvallur",
    year: "2016",
    description: "Completed secondary education with excellent academic performance.",
  },
];

const certifications = [
  {
    name: "SEBI DR Drill Achievement",
    organization: "Securities and Exchange Board of India",
    date: "2024",
    description: "Recognized for achieving successful Disaster Recovery drill conducted by SEBI",
  },
  {
    name: "Production Support Specialist",
    organization: "Nusummit Technologies",
    date: "2023",
    description: "Certified in production support operations and incident management",
  },
  {
    name: "Unix/Linux System Administration",
    organization: "Professional Certification",
    date: "2022",
    description: "Advanced certification in Unix/Linux system administration and shell scripting",
  },
];

export function Education() {
  return (
    <section id="education" className="py-20 px-4 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4">Education & Certifications</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#7C3AED] to-[#9333EA] mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {education.map((item, index) => {
            const Icon = GraduationCap;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="glass-strong rounded-2xl p-8 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#7C3AED]/20 to-transparent rounded-bl-[100px] opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex p-4 bg-gradient-to-br from-[#7C3AED]/20 to-[#9333EA]/20 rounded-2xl mb-6"
                >
                  <Icon className="w-8 h-8 text-[#9333EA]" />
                </motion.div>

                <h3 className="text-2xl mb-2">{item.degree}</h3>
                <p className="text-[#9333EA] mb-2">{item.institution}, {item.location}</p>
                <p className="text-sm text-gray-500 mb-2">{item.year}</p>
                <p className="text-sm text-gray-500">{item.description}</p>
              </motion.div>
            );
          })}
          {certifications.map((item, index) => {
            const Icon = Award;
            return (
              <motion.div
                key={index + education.length}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="glass-strong rounded-2xl p-8 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#7C3AED]/20 to-transparent rounded-bl-[100px] opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex p-4 bg-gradient-to-br from-[#7C3AED]/20 to-[#9333EA]/20 rounded-2xl mb-6"
                >
                  <Icon className="w-8 h-8 text-[#9333EA]" />
                </motion.div>

                <h3 className="text-2xl mb-2">{item.name}</h3>
                <p className="text-[#9333EA] mb-2">{item.organization}</p>
                <p className="text-sm text-gray-500 mb-2">{item.date}</p>
                <p className="text-sm text-gray-500">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}