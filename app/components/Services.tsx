"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Web Development",
    description: "Custom web applications built with modern frameworks like React and Next.js.",
    icon: "🌐"
  },
  {
    title: "Mobile Apps",
    description: "Native and cross-platform mobile solutions for iOS and Android.",
    icon: "📱"
  },
  {
    title: "UI/UX Design",
    description: "User-centric design that focuses on intuitive experiences and visual appeal.",
    icon: "🎨"
  },
  {
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and serverless architecture management.",
    icon: "☁️"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-8 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Expertise</h2>
          <p className="text-zinc-600 dark:text-zinc-400">Transforming ideas into digital reality with cutting-edge technology.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="text-4xl mb-6">{service.icon}</div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
