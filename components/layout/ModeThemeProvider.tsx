"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";

type RealmMode = "classic" | "fantasy";
type ThemeMode = "light" | "dark";

type ModeThemeContextValue = {
  mode: RealmMode;
  theme: ThemeMode;
  setMode: (m: RealmMode) => void;
  toggleMode: () => void;
  setTheme: (t: ThemeMode) => void;
  toggleTheme: () => void;
};

const ModeThemeContext = createContext<ModeThemeContextValue | null>(null);

const STORAGE_KEYS = {
  mode: "tbr-mode",
  theme: "tbr-theme",
};

export function ModeThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<RealmMode>("fantasy");
  const [theme, setThemeState] = useState<ThemeMode>("light");
  const [transitionKey, setTransitionKey] = useState<number>(0);
  const [cursor, setCursor] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [showCorruption, setShowCorruption] = useState(false);

  useEffect(() => {
    const m =
      (typeof window !== "undefined" &&
        (localStorage.getItem(STORAGE_KEYS.mode) as RealmMode)) ||
      "fantasy";
    const t =
      (typeof window !== "undefined" &&
        (localStorage.getItem(STORAGE_KEYS.theme) as ThemeMode)) ||
      "light";
    setModeState(m);
    setThemeState(t);
    applyThemeClass(t);
  }, []);

  const applyThemeClass = (t: ThemeMode) => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    if (t === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
  };

  const setMode = useCallback((m: RealmMode) => {
    setModeState(m);
    if (typeof window !== "undefined")
      localStorage.setItem(STORAGE_KEYS.mode, m);
    // trigger portal warp transition
    setTransitionKey((k) => k + 1);
  }, []);

  const setTheme = useCallback((t: ThemeMode) => {
    setThemeState(t);
    if (typeof window !== "undefined")
      localStorage.setItem(STORAGE_KEYS.theme, t);
    applyThemeClass(t);
    setTransitionKey((k) => k + 1);
    // corruption effect only in fantasy when switching to dark
    if (mode === "fantasy" && t === "dark") {
      setShowCorruption(true);
      setTimeout(() => setShowCorruption(false), 700);
    }
    // update accent and meta theme-color
    const accent =
      mode === "fantasy"
        ? t === "light"
          ? "#ffdf6b"
          : "#a83232"
        : t === "light"
        ? "#6a0dad"
        : "#9b59b6";
    if (typeof document !== "undefined") {
      document.documentElement.style.setProperty(
        "--accent",
        hexToHslVar(accent)
      );
      const meta = document.querySelector(
        'meta[name="theme-color"]'
      ) as HTMLMetaElement | null;
      if (meta)
        meta.content =
          mode === "fantasy"
            ? t === "light"
              ? "#6a0dad"
              : "#1a0f1a"
            : t === "light"
            ? "#f8f5fa"
            : "#1a1a2e";
    }
  }, []);

  const toggleMode = useCallback(
    () => setMode(mode === "classic" ? "fantasy" : "classic"),
    [mode, setMode]
  );
  const toggleTheme = useCallback(
    () => setTheme(theme === "light" ? "dark" : "light"),
    [theme, setTheme]
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key.toLowerCase() === "m") toggleMode();
      if (e.key.toLowerCase() === "l") toggleTheme();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleMode, toggleTheme]);

  // cursor tracking for glowing orb (fantasy only)
  useEffect(() => {
    function onMove(e: MouseEvent) {
      setCursor({ x: e.clientX, y: e.clientY });
      // update CSS vars for corruption center
      document.documentElement.style.setProperty(
        "--cx",
        `${(e.clientX / window.innerWidth) * 100}%`
      );
      document.documentElement.style.setProperty(
        "--cy",
        `${(e.clientY / window.innerHeight) * 100}%`
      );
    }
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const value = useMemo<ModeThemeContextValue>(
    () => ({ mode, theme, setMode, toggleMode, setTheme, toggleTheme }),
    [mode, theme, setMode, toggleMode, setTheme, toggleTheme]
  );

  const bgClass =
    mode === "fantasy"
      ? theme === "light"
        ? "cosmic-gradient"
        : "corrupted-gradient"
      : "";

  return (
    <ModeThemeContext.Provider value={value}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={transitionKey}
          className={`min-h-dvh ${bgClass}`}
          initial={{ opacity: 0, filter: "blur(8px) saturate(0.8)" }}
          animate={{ opacity: 1, filter: "blur(0px) saturate(1)" }}
          exit={{ opacity: 0, filter: "blur(8px) saturate(0.8)" }}
          transition={{ duration: 0.4 }}
        >
          <div className={mode === "fantasy" ? "relative" : ""}>
            {mode === "fantasy" && <div className="starfield" />}
            {mode === "fantasy" && (
              <div
                className={`corruption-overlay ${
                  showCorruption ? "active" : ""
                }`}
                aria-hidden
              />
            )}
            {mode === "fantasy" && (
              <div
                className="cursor-orb"
                style={{ left: cursor.x, top: cursor.y }}
                aria-hidden
              />
            )}
            {children}
          </div>
        </motion.div>
      </AnimatePresence>
    </ModeThemeContext.Provider>
  );
}

function hexToHslVar(hex: string): string {
  const { h, s, l } = hexToHsl(hex);
  return `${h} ${s}% ${l}%`;
}

function hexToHsl(hex: string): { h: number; s: number; l: number } {
  let c = hex.replace("#", "");
  if (c.length === 3)
    c = c
      .split("")
      .map((x) => x + x)
      .join("");
  const r = parseInt(c.substring(0, 2), 16) / 255;
  const g = parseInt(c.substring(2, 4), 16) / 255;
  const b = parseInt(c.substring(4, 6), 16) / 255;
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b);
  let h = 0,
    s = 0,
    l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }
  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function useModeTheme() {
  const ctx = useContext(ModeThemeContext);
  if (!ctx)
    throw new Error("useModeTheme must be used within ModeThemeProvider");
  return ctx;
}
