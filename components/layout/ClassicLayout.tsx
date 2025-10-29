"use client";

import { motion } from "framer-motion";
import { Nav } from "./Nav";

interface ClassicLayoutProps {
  children: React.ReactNode;
}

export function ClassicLayout({ children }: ClassicLayoutProps) {
  return (
    <>
      <Nav />
      <motion.main
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="min-h-screen pb-16"
      >
        {children}
      </motion.main>
      <footer className="border-t border-foreground/10 py-8">
        <div className="mx-auto max-w-6xl px-4 text-center text-sm opacity-70">
          <p>© {new Date().getFullYear()} Nour Azouz. All rights reserved.</p>
          <p className="mt-2 text-xs opacity-60">
            Built with Next.js, React, and TailwindCSS
          </p>
        </div>
      </footer>
    </>
  );
}
