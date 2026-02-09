"use client";
import React from "react";
import { motion } from "framer-motion";
import { Calendar, Trophy, Cpu, Wifi, Zap, Sparkles } from "lucide-react";
import { Card3D } from "@/components/ui/card-3d";
import { SpotlightCard, GlowingCard } from "@/components/ui/spotlight-card";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const events = [
  {
    title: "DJ Spark",
    description:
      "National Level project competition organized by IETE-ISF DJSCE, bringing together engineering students from across Maharashtra to showcase innovative electronics and telecommunication projects. One of the flagship events of the EXTC department.",
    icon: Trophy,
    gradient: "from-yellow-500 via-amber-500 to-orange-500",
    neonColor: "shadow-yellow-500/50",
    borderColor: "border-yellow-500/50",
    glowColor: "bg-gradient-to-r from-yellow-600 via-amber-600 to-orange-600",
    featured: true,
  },
  {
    title: "DJ Strike",
    description:
      "A thrilling technical treasure hunt that tests participants on their problem-solving abilities, logical reasoning, and knowledge of electronics. Teams compete through multiple rounds of challenging puzzles and tasks.",
    icon: Zap,
    gradient: "from-cyan-500 via-blue-500 to-cyan-600",
    neonColor: "shadow-cyan-500/50",
    borderColor: "border-cyan-500/50",
    glowColor: "bg-gradient-to-r from-cyan-600 via-blue-600 to-cyan-600",
  },
  {
    title: "Unplugged",
    description:
      "The cultural and non-technical face of IETE, bringing the creative and fun side out of engineering students. Features games, performances, and interactive activities that go beyond the textbook.",
    icon: Sparkles,
    gradient: "from-purple-500 via-pink-500 to-rose-500",
    neonColor: "shadow-purple-500/50",
    borderColor: "border-purple-500/50",
    glowColor: "bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600",
  },
  {
    title: "Encore",
    description:
      "An inter-college technical fest that brings together students from various colleges for a day of competitive events, workshops, and knowledge sharing in the domain of electronics and telecommunication.",
    icon: Cpu,
    gradient: "from-blue-500 via-cyan-500 to-blue-600",
    neonColor: "shadow-blue-500/50",
    borderColor: "border-blue-500/50",
    glowColor: "bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600",
  },
  {
    title: "ICWICON",
    description:
      "International Conference on Wireless Information and Communication Networks — a prestigious academic conference bringing together researchers, professionals, and students to discuss advancements in wireless communication and networking.",
    icon: Wifi,
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    neonColor: "shadow-emerald-500/50",
    borderColor: "border-emerald-500/50",
    glowColor: "bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600",
  },
];

export function EventsSection() {
  return (
    <section id="events" className="relative bg-black py-20">
      {/* Animated circuit grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#06b6d420_1px,transparent_1px),linear-gradient(to_bottom,#06b6d420_1px,transparent_1px)] bg-[size:3rem_3rem]" />
      
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_70%)]" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div {...fadeInUp} className="mb-16 text-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="mb-6 inline-flex items-center space-x-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-6 py-2 backdrop-blur-sm"
          >
            <Calendar className="h-4 w-4 text-cyan-400" />
            <span className="text-sm font-bold text-cyan-300">Events & Activities</span>
          </motion.div>
          
          <h2 className="mb-6 text-5xl font-black md:text-6xl lg:text-7xl">
            <span className="bg-gradient-to-r from-cyan-400 via-yellow-400 to-cyan-400 bg-clip-text text-transparent">
              Our Events
            </span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-cyan-100/70">
            From national-level competitions to skill development workshops, we organize various events
            to enhance technical and professional skills of our community members.
          </p>
        </motion.div>

        {/* Events Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={event.featured ? "md:col-span-2 lg:col-span-3" : ""}
            >
              <GlowingCard glowClassName={event.glowColor}>
                <Card3D>
                  <SpotlightCard className="group relative h-full overflow-hidden rounded-2xl border-2 border-white/10 bg-gradient-to-br from-white/5 to-white/10 p-6 backdrop-blur-sm transition-all hover:border-white/30">
                    {/* Neon corner accents */}
                    <div className={`absolute left-0 top-0 h-16 w-16 border-l-4 border-t-4 ${event.borderColor} opacity-50 transition-opacity group-hover:opacity-100`}></div>
                    <div className={`absolute bottom-0 right-0 h-16 w-16 border-b-4 border-r-4 ${event.borderColor} opacity-50 transition-opacity group-hover:opacity-100`}></div>
                    
                    {/* Animated diagonal line */}
                    <div className={`absolute -right-16 top-0 h-full w-32 bg-gradient-to-br ${event.gradient} opacity-10 blur-2xl transition-all group-hover:opacity-20 group-hover:blur-3xl`}></div>
                    
                    <div className={`relative z-10 ${event.featured ? 'flex flex-col md:flex-row md:items-center md:gap-8' : ''}`}>
                      {/* Icon */}
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className={`mb-6 inline-flex rounded-2xl bg-gradient-to-br ${event.gradient} p-4 shadow-2xl ${event.neonColor} ${event.featured ? 'md:mb-0' : ''}`}
                      >
                        <event.icon className={`text-white ${event.featured ? 'h-12 w-12 md:h-16 md:w-16' : 'h-8 w-8'}`} />
                      </motion.div>
                      
                      <div className="flex-1">
                        {/* Title */}
                        <h3 className={`mb-3 font-black text-white ${event.featured ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>
                          {event.title}
                        </h3>
                        
                        {/* Description */}
                        <p className={`leading-relaxed text-cyan-100/80 ${event.featured ? 'text-lg' : 'text-base'}`}>
                          {event.description}
                        </p>
                        
                        {/* Decorative gradient bar */}
                        <div className={`mt-4 h-1 rounded-full bg-gradient-to-r ${event.gradient}`}></div>
                        
                        {/* Hover glow effect */}
                        <motion.div
                          className={`absolute -bottom-2 left-1/2 h-20 w-3/4 -translate-x-1/2 rounded-full bg-gradient-to-r ${event.gradient} opacity-0 blur-3xl transition-opacity group-hover:opacity-30`}
                        ></motion.div>
                      </div>
                    </div>
                  </SpotlightCard>
                </Card3D>
              </GlowingCard>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          {...fadeInUp}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col items-center space-y-4 rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-cyan-950/40 to-blue-950/40 p-8 backdrop-blur-xl md:flex-row md:space-x-6 md:space-y-0">
            <Zap className="h-12 w-12 text-yellow-400" />
            <div className="text-left">
              <h3 className="text-2xl font-black text-white">Want to participate?</h3>
              <p className="text-cyan-100/70">Stay tuned for announcements on upcoming events!</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-3 font-bold text-white shadow-2xl shadow-cyan-500/50 transition-shadow hover:shadow-cyan-500/80"
            >
              Join Now
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
