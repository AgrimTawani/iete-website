"use client";
import React, { useState, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { useRouter } from "next/navigation";
import { Menu, X, Zap, ChevronDown } from "lucide-react";

interface NavItem {
  name: string;
  link?: string;
  submenu?: { name: string; link: string; description: string }[];
}

const navItems: NavItem[] = [
  { name: "Home", link: "#hero" },
  {
    name: "Events",
    submenu: [
      { name: "DJ Spark", link: "/spark", description: "National level project competition" },
      { name: "DJ Strike", link: "/strike", description: "Technical treasure hunt" },
      { name: "Unplugged", link: "/unplugged", description: "Cultural & non-technical event" },
      { name: "Encore", link: "/encore", description: "Inter-college tech fest" },
      { name: "ICWICON", link: "/icwicon", description: "International conference" },
    ],
  },
  {
    name: "Teams",
    submenu: [
      { name: "DJS Arya", link: "/arya", description: "CanSat team" },
      { name: "DJS Antariksh", link: "/antariksh", description: "Mars Rover team" },
    ],
  },
  { name: "Core", link: "#team" },
  { name: "Contact", link: "#contact" },
];

export function AdvancedNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 50);
  });

  const router = useRouter();

  const scrollToSection = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
      e.preventDefault();
      setIsOpen(false);
      setActiveSubmenu(null);

      // Route links (not hash)
      if (!href.startsWith("#")) {
        router.push(href);
        return;
      }

      const targetId = href.replace("#", "");
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      } else if (targetId === "hero") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [router]
  );

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/80 shadow-lg shadow-cyan-500/10 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      {/* Subtle bottom glow line */}
      {scrolled && (
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, "#hero")}
            className="flex items-center space-x-3 cursor-pointer"
          >
            <div className="rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 p-2 shadow-lg shadow-cyan-500/30">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="text-lg font-black text-white">IETE-ISF</span>
              <span className="ml-2 text-xs font-semibold text-cyan-400">DJSCE</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center space-x-1 lg:flex">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.submenu && setActiveSubmenu(item.name)}
                onMouseLeave={() => setActiveSubmenu(null)}
              >
                {item.link ? (
                  <a
                    href={item.link}
                    onClick={(e) => scrollToSection(e, item.link!)}
                    className="group relative px-4 py-2.5 text-[15px] font-semibold text-white transition-colors hover:text-cyan-300 cursor-pointer"
                  >
                    {item.name}
                    <span className="absolute bottom-1 left-4 right-4 h-[2px] origin-left scale-x-0 rounded-full bg-cyan-400 transition-transform group-hover:scale-x-100" />
                  </a>
                ) : (
                  <button
                    className="group relative flex items-center space-x-1 px-4 py-2.5 text-[15px] font-semibold text-white transition-colors hover:text-cyan-300"
                  >
                    <span>{item.name}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        activeSubmenu === item.name ? "rotate-180" : ""
                      }`}
                    />
                    <span className="absolute bottom-1 left-4 right-4 h-[2px] origin-left scale-x-0 rounded-full bg-cyan-400 transition-transform group-hover:scale-x-100" />
                  </button>
                )}

                {/* Dropdown */}
                <AnimatePresence>
                  {item.submenu && activeSubmenu === item.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 top-full mt-1 w-64"
                    >
                      <div className="overflow-hidden rounded-xl border border-white/10 bg-black/90 p-1.5 shadow-2xl shadow-cyan-500/10 backdrop-blur-2xl">
                        <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
                        {item.submenu.map((sub) => (
                          <a
                            key={sub.name}
                            href={sub.link}
                            onClick={(e) => scrollToSection(e, sub.link)}
                            className="group block rounded-lg px-3 py-2.5 transition-colors hover:bg-white/5"
                          >
                            <div className="text-sm font-semibold text-white/90 group-hover:text-cyan-400 transition-colors">
                              {sub.name}
                            </div>
                            <div className="text-xs text-white/40">{sub.description}</div>
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white transition-colors hover:border-cyan-500/30 hover:text-cyan-300 lg:hidden"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-white/5 bg-black/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-0.5 px-4 py-3">
              {navItems.map((item) => (
                <div key={item.name}>
                  {item.link ? (
                    <a
                      href={item.link}
                      onClick={(e) => scrollToSection(e, item.link!)}
                      className="block rounded-lg px-4 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-white/5 hover:text-cyan-300"
                    >
                      {item.name}
                    </a>
                  ) : (
                    <>
                      <button
                        onClick={() =>
                          setActiveSubmenu(activeSubmenu === item.name ? null : item.name)
                        }
                        className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-white/5 hover:text-cyan-300"
                      >
                        <span>{item.name}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            activeSubmenu === item.name ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {activeSubmenu === item.name && item.submenu && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="ml-4 border-l border-white/10 pl-4"
                          >
                            {item.submenu.map((sub) => (
                              <a
                                key={sub.name}
                                href={sub.link}
                                onClick={(e) => scrollToSection(e, sub.link)}
                                className="block rounded-lg px-3 py-2 text-sm text-white/60 transition-colors hover:text-white"
                              >
                                {sub.name}
                              </a>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
