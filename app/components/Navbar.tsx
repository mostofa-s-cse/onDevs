"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 bg-white/80 backdrop-blur-md dark:bg-black/80 border-b border-zinc-200 dark:border-zinc-800"
    >
      <Link href="/" className="text-2xl font-bold tracking-tighter text-black dark:text-white">
        ONDEVS
      </Link>
      <div className="hidden md:flex items-center gap-8">
        <Link href="#services" className="text-sm font-medium hover:text-blue-600 transition-colors">Services</Link>
        <Link href="#portfolio" className="text-sm font-medium hover:text-blue-600 transition-colors">Portfolio</Link>
        <Link href="#about" className="text-sm font-medium hover:text-blue-600 transition-colors">About</Link>
        <Link href="#contact" className="px-5 py-2 text-sm font-semibold bg-black text-white dark:bg-white dark:text-black rounded-full hover:scale-105 transition-transform">
          Start a Project
        </Link>
      </div>
    </motion.nav>
  );
}
