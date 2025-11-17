"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { 
  Menu, X, Zap, Cpu, Users, Trophy, Mail, Sparkles, 
  ChevronDown, Home, Calendar, Layers, Radio, BookOpen
} from "lucide-react";

interface SubItem {
  name: string;
  link: string;
  icon: React.ReactNode;
  description: string;
}

interface NavItem {
  name: string;
  link?: string;
  icon?: React.ReactNode;
  submenu?: SubItem[];
}

const navItems: NavItem[] = [
  { 
    name: "Home", 
    link: "/",
    icon: <Home className="h-4 w-4" />
  },
  { 
    name: "About",
    icon: <Sparkles className="h-4 w-4" />,
    submenu: [
      { 
        name: "Vision & Mission", 
        link: "/#about", 
        icon: <Sparkles className="h-4 w-4" />, 
        description: "Our goals and aspirations" 
      },
      { 
        name: "Faculty Advisors", 
        link: "/team#faculty", 
        icon: <Users className="h-4 w-4" />, 
        description: "Meet our mentors" 
      },
      { 
        name: "Core Committee", 
        link: "/team", 
        icon: <Layers className="h-4 w-4" />, 
        description: "Student leadership" 
      },
    ]
  },
  {
    name: "Events",
    icon: <Calendar className="h-4 w-4" />,
    submenu: [
      { 
        name: "DJ Spark", 
        link: "/spark", 
        icon: <Trophy className="h-4 w-4" />, 
        description: "National level competition" 
      },
      { 
        name: "Workshops", 
        link: "/#events", 
        icon: <Cpu className="h-4 w-4" />, 
        description: "Technical training sessions" 
      },
      { 
        name: "Guest Lectures", 
        link: "/#events", 
        icon: <Radio className="h-4 w-4" />, 
        description: "Industry expert talks" 
      },
      { 
        name: "All Activities", 
        link: "/#events", 
        icon: <BookOpen className="h-4 w-4" />, 
        description: "View complete calendar" 
      },
    ]
  },
  { 
    name: "Team", 
    link: "/team",
    icon: <Users className="h-4 w-4" />
  },
  { 
    name: "Contact", 
    link: "/contact",
    icon: <Mail className="h-4 w-4" />
  },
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

  return (
    <>
      <motion.nav
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          scrolled 
            ? "bg-black/80 shadow-lg shadow-cyan-500/20 backdrop-blur-xl" 
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="group relative flex items-center space-x-3">
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 opacity-50 blur-xl group-hover:opacity-100"></div>
                <div className="relative rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 p-2.5 shadow-lg shadow-cyan-500/50">
                  <Zap className="h-6 w-6 text-white" />
                </div>
              </motion.div>
              <div>
                <div className="text-lg font-black text-white">IETE-ISF</div>
                <div className="text-xs font-bold text-cyan-400">DJ SANGHVI</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden items-center space-x-1 lg:flex">
              {navItems.map((item, idx) => (
                <div
                  key={idx}
                  className="relative"
                  onMouseEnter={() => item.submenu && setActiveSubmenu(item.name)}
                  onMouseLeave={() => setActiveSubmenu(null)}
                >
                  {item.link ? (
                    <Link href={item.link}>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="group relative overflow-hidden rounded-xl px-4 py-2.5"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0 opacity-0 transition-opacity group-hover:opacity-100"></div>
                        <div className="relative flex items-center space-x-2">
                          {item.icon}
                          <span className="font-semibold text-cyan-100 transition-colors group-hover:text-white">
                            {item.name}
                          </span>
                        </div>
                      </motion.div>
                    </Link>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="group relative flex items-center space-x-2 overflow-hidden rounded-xl px-4 py-2.5"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0 opacity-0 transition-opacity group-hover:opacity-100"></div>
                      <div className="relative flex items-center space-x-2">
                        {item.icon}
                        <span className="font-semibold text-cyan-100 transition-colors group-hover:text-white">
                          {item.name}
                        </span>
                        {item.submenu && (
                          <ChevronDown className={`h-4 w-4 transition-transform ${activeSubmenu === item.name ? 'rotate-180' : ''}`} />
                        )}
                      </div>
                    </motion.button>
                  )}

                  {/* Mega Menu Dropdown */}
                  <AnimatePresence>
                    {item.submenu && activeSubmenu === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 top-full mt-2 w-80 origin-top"
                      >
                        <div className="overflow-hidden rounded-2xl border border-cyan-500/30 bg-black/95 p-2 shadow-2xl shadow-cyan-500/20 backdrop-blur-xl">
                          {/* Glowing top border */}
                          <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
                          
                          {item.submenu.map((subItem, subIdx) => (
                            <Link key={subIdx} href={subItem.link}>
                              <motion.div
                                whileHover={{ x: 4 }}
                                className="group relative overflow-hidden rounded-xl p-3 transition-colors hover:bg-cyan-500/10"
                              >
                                <div className="flex items-start space-x-3">
                                  <div className="rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 p-2 transition-all group-hover:from-cyan-500/30 group-hover:to-blue-600/30">
                                    {subItem.icon}
                                  </div>
                                  <div className="flex-1">
                                    <div className="font-semibold text-white">{subItem.name}</div>
                                    <div className="text-xs text-cyan-100/60">{subItem.description}</div>
                                  </div>
                                </div>
                                
                                {/* Hover indicator */}
                                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-cyan-500 to-blue-600 transition-all group-hover:w-full"></div>
                              </motion.div>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div className="hidden lg:block">
              <Link href="/spark">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(6, 182, 212, 0.6)" }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 px-6 py-2.5 font-bold text-black shadow-lg shadow-yellow-500/50 transition-shadow"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-amber-500 opacity-0 transition-opacity group-hover:opacity-100"></div>
                  <div className="relative flex items-center space-x-2">
                    <Trophy className="h-4 w-4" />
                    <span>DJ Spark</span>
                  </div>
                </motion.button>
              </Link>
            </motion.div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-xl bg-cyan-500/10 p-2 text-cyan-400 backdrop-blur-sm lg:hidden"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="border-t border-cyan-500/20 bg-black/95 backdrop-blur-xl lg:hidden"
            >
              <div className="mx-auto max-w-7xl space-y-1 px-4 py-4">
                {navItems.map((item, idx) => (
                  <div key={idx}>
                    {item.link ? (
                      <Link href={item.link} onClick={() => setIsOpen(false)}>
                        <motion.div
                          whileTap={{ scale: 0.98 }}
                          className="flex items-center space-x-3 rounded-xl px-4 py-3 text-cyan-100 transition-colors hover:bg-cyan-500/10 hover:text-white"
                        >
                          {item.icon}
                          <span className="font-semibold">{item.name}</span>
                        </motion.div>
                      </Link>
                    ) : (
                      <>
                        <motion.button
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setActiveSubmenu(activeSubmenu === item.name ? null : item.name)}
                          className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-cyan-100 transition-colors hover:bg-cyan-500/10 hover:text-white"
                        >
                          <div className="flex items-center space-x-3">
                            {item.icon}
                            <span className="font-semibold">{item.name}</span>
                          </div>
                          <ChevronDown className={`h-4 w-4 transition-transform ${activeSubmenu === item.name ? 'rotate-180' : ''}`} />
                        </motion.button>
                        
                        <AnimatePresence>
                          {activeSubmenu === item.name && item.submenu && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="ml-4 mt-1 space-y-1 border-l-2 border-cyan-500/30 pl-4"
                            >
                              {item.submenu.map((subItem, subIdx) => (
                                <Link key={subIdx} href={subItem.link} onClick={() => setIsOpen(false)}>
                                  <motion.div
                                    whileTap={{ scale: 0.98 }}
                                    className="flex items-start space-x-3 rounded-xl px-3 py-2 transition-colors hover:bg-cyan-500/10"
                                  >
                                    <div className="mt-0.5">{subItem.icon}</div>
                                    <div>
                                      <div className="font-medium text-white">{subItem.name}</div>
                                      <div className="text-xs text-cyan-100/60">{subItem.description}</div>
                                    </div>
                                  </motion.div>
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    )}
                  </div>
                ))}
                
                {/* Mobile CTA */}
                <Link href="/spark" onClick={() => setIsOpen(false)}>
                  <motion.div
                    whileTap={{ scale: 0.98 }}
                    className="mt-4 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 px-4 py-3 text-center font-bold text-black shadow-lg shadow-yellow-500/50"
                  >
                    <div className="flex items-center justify-center space-x-2">
                      <Trophy className="h-5 w-5" />
                      <span>DJ Spark Competition</span>
                    </div>
                  </motion.div>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Removed floating indicator */}
    </>
  );
}
