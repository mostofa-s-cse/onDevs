"use client";

import { motion } from "framer-motion";

const projects = [
  { title: "E-Commerce Platform", category: "Web App", color: "bg-blue-100" },
  { title: "FinTech Dashboard", category: "UI/UX", color: "bg-purple-100" },
  { title: "Healthcare App", category: "Mobile", color: "bg-green-100" },
  { title: "Logistics System", category: "Enterprise", color: "bg-orange-100" }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-zinc-600 dark:text-zinc-400">A glimpse into some of our recent digital transformations.</p>
          </div>
          <button className="text-blue-600 font-bold hover:underline">View All Projects →</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className={`aspect-video rounded-3xl mb-6 overflow-hidden ${project.color} flex items-center justify-center transition-transform group-hover:scale-[1.02]`}>
                <div className="w-20 h-20 rounded-full bg-white/50 backdrop-blur shadow-sm flex items-center justify-center text-2xl">
                  🚀
                </div>
              </div>
              <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">{project.category}</span>
              <h3 className="text-2xl font-bold mt-2 group-hover:text-blue-600 transition-colors">{project.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
