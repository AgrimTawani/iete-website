"use client";
import React from "react";
import { motion } from "framer-motion";
import { Eye, Target, Lightbulb, Users, Zap, Radio, Rocket, Award } from "lucide-react";
import { Card3D } from "@/components/ui/card-3d";
import { SpotlightCard, GlowingCard } from "@/components/ui/spotlight-card";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export function AboutSection() {
  return (
    <section id="about" className="relative bg-black py-20">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e920_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e920_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Introduction */}
        <motion.div {...fadeInUp} className="mb-16 text-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="mb-6 inline-flex items-center space-x-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-6 py-2 backdrop-blur-sm"
          >
            <Zap className="h-4 w-4 text-cyan-400" />
            <span className="text-sm font-bold text-cyan-300">About Us</span>
          </motion.div>
          
          <h2 className="mb-6 text-5xl font-black md:text-6xl lg:text-7xl">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              IETE-ISF
            </span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-cyan-100/70">
            The Institution of Electronics and Telecommunication Engineers (IETE) is India&apos;s leading
            recognised professional society devoted to the advancement of science and technology of
            Electronics, Telecommunication and IT.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-lg font-bold text-white">
            We, the students of Electronics and Telecommunication Engineering (EXTC) at D.J. Sanghvi,
            are a student forum of IETE who are responsible for improving the standard of engineering
            education within our college.
          </p>
        </motion.div>

        {/* Vision and Mission Cards */}
        <div className="mb-20 grid gap-8 md:grid-cols-2">
          {/* Vision Card */}
          <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
            <GlowingCard>
              <SpotlightCard className="group relative h-full overflow-hidden rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-950/40 to-blue-950/40 p-8 backdrop-blur-xl">
                {/* Animated corner accents */}
                <div className="absolute left-0 top-0 h-20 w-20 border-l-4 border-t-4 border-cyan-500/50"></div>
                <div className="absolute bottom-0 right-0 h-20 w-20 border-b-4 border-r-4 border-blue-500/50"></div>
                
                <div className="relative z-10">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="mb-6 inline-flex rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 p-4 shadow-2xl shadow-cyan-500/50"
                  >
                    <Eye className="h-8 w-8 text-white" />
                  </motion.div>
                  <h3 className="mb-4 text-3xl font-black text-white">
                    Our Vision
                  </h3>
                  <p className="text-lg leading-relaxed text-cyan-100/80">
                    To transform engineering graduates into technically skilled Electronics and
                    Telecommunication Engineers through professional training and skill development.
                  </p>
                  
                  {/* Decorative element */}
                  <div className="mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600"></div>
                </div>
              </SpotlightCard>
            </GlowingCard>
          </motion.div>

          {/* Mission Card */}
          <motion.div {...fadeInUp} transition={{ delay: 0.3 }}>
            <GlowingCard glowClassName="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600">
              <SpotlightCard className="group relative h-full overflow-hidden rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-950/40 to-blue-950/40 p-8 backdrop-blur-xl">
                {/* Animated corner accents */}
                <div className="absolute left-0 top-0 h-20 w-20 border-l-4 border-t-4 border-purple-500/50"></div>
                <div className="absolute bottom-0 right-0 h-20 w-20 border-b-4 border-r-4 border-blue-500/50"></div>
                
                <div className="relative z-10">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: -360 }}
                    transition={{ duration: 0.5 }}
                    className="mb-6 inline-flex rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 p-4 shadow-2xl shadow-purple-500/50"
                  >
                    <Target className="h-8 w-8 text-white" />
                  </motion.div>
                  <h3 className="mb-4 text-3xl font-black text-white">
                    Our Mission
                  </h3>
                  <ul className="space-y-4 text-lg text-purple-100/80">
                    <li className="flex items-start space-x-3">
                      <div className="mt-1 rounded-full bg-purple-500 p-1">
                        <Lightbulb className="h-4 w-4 text-white" />
                      </div>
                      <span>
                        To offer platform for budding engineers to develop professional skills required to
                        offer technological solutions to real world problems.
                      </span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="mt-1 rounded-full bg-blue-500 p-1">
                        <Users className="h-4 w-4 text-white" />
                      </div>
                      <span>
                        To create opportunities for engineering graduates to work as an individual/team
                        leader while working on multidisciplinary engineering problems.
                      </span>
                    </li>
                  </ul>
                  
                  {/* Decorative element */}
                  <div className="mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-purple-500 to-blue-600"></div>
                </div>
              </SpotlightCard>
            </GlowingCard>
          </motion.div>
        </div>

        {/* Features Grid with 3D Cards */}
        <motion.div {...fadeInUp} transition={{ delay: 0.4 }}>
          <h3 className="mb-8 text-center text-3xl font-black text-white">
            What We Offer
          </h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Rocket,
                title: "Skill Development",
                description: "Comprehensive training programs and workshops",
                gradient: "from-red-500 to-orange-500",
              },
              {
                icon: Zap,
                title: "Research & Innovation",
                description: "Encouraging innovative projects and research",
                gradient: "from-yellow-500 to-amber-500",
              },
              {
                icon: Radio,
                title: "Industry Connect",
                description: "Building bridges with industry professionals",
                gradient: "from-green-500 to-emerald-500",
              },
              {
                icon: Award,
                title: "Competitions",
                description: "Organizing national-level tech events",
                gradient: "from-blue-500 to-indigo-500",
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card3D>
                  <SpotlightCard className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/10 p-6 backdrop-blur-sm transition-all hover:border-white/30">
                    <div className={`mb-4 inline-flex rounded-xl bg-gradient-to-br ${feature.gradient} p-3 shadow-lg`}>
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <h4 className="mb-2 text-lg font-bold text-white">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-white/60">
                      {feature.description}
                    </p>
                  </SpotlightCard>
                </Card3D>
              </motion.div>
            ))}
          </div>
        </motion.div>


      </div>
    </section>
  );
}
