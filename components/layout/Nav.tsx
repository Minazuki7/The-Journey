"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Nav() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // Keyboard shortcut: L toggles theme
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "l" || e.key === "L") {
        if (
          document.activeElement?.tagName !== "INPUT" &&
          document.activeElement?.tagName !== "TEXTAREA"
        ) {
          setTheme(theme === "dark" ? "light" : "dark");
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [theme, setTheme]);

  return (
    <header className="w-full sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-foreground/10">
      <nav className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
        <Link
          href="/classic"
          className="text-xl font-semibold tracking-tight hover:text-accent transition-colors"
        >
          Nour Azouz
        </Link>
        <div className="flex items-center gap-6 text-sm">
          <Link
            href="/classic"
            className="opacity-80 hover:opacity-100 hover:text-accent transition-all"
          >
            Home
          </Link>
          <Link
            href="/classic/about"
            className="opacity-80 hover:opacity-100 hover:text-accent transition-all"
          >
            About
          </Link>
          <Link
            href="/classic/projects"
            className="opacity-80 hover:opacity-100 hover:text-accent transition-all"
          >
            Projects
          </Link>
          <Link
            href="/classic/contact"
            className="opacity-80 hover:opacity-100 hover:text-accent transition-all"
          >
            Contact
          </Link>

          {/* Theme Toggle Button */}
          {mounted && (
            <motion.button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-lg hover:bg-surface transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Toggle theme"
              title="Toggle theme (L)"
            >
              <motion.div
                initial={false}
                animate={{ rotate: theme === "dark" ? 180 : 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                {theme === "dark" ? (
                  <Moon className="w-5 h-5 text-accent" />
                ) : (
                  <Sun className="w-5 h-5 text-accent" />
                )}
              </motion.div>
            </motion.button>
          )}
        </div>
      </nav>
    </header>
  );
}
