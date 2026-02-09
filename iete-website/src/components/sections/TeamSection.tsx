"use client";
import React from "react";
import { motion } from "framer-motion";
import { Users, Mail, Linkedin } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const teamMembers = {
  faculty: [
    {
      name: "Dr. Faculty Advisor",
      role: "Faculty Advisor",
      department: "EXTC Department",
      image: "/placeholder-avatar.jpg",
    },
  ],
  core: [
    {
      name: "Student President",
      role: "President",
      year: "Final Year",
      email: "president@example.com",
    },
    {
      name: "Student VP",
      role: "Vice President",
      year: "Third Year",
      email: "vp@example.com",
    },
    {
      name: "Event Head",
      role: "Event Coordinator",
      year: "Third Year",
      email: "events@example.com",
    },
    {
      name: "Technical Head",
      role: "Technical Lead",
      year: "Final Year",
      email: "tech@example.com",
    },
    {
      name: "Marketing Head",
      role: "Marketing Lead",
      year: "Third Year",
      email: "marketing@example.com",
    },
    {
      name: "Design Head",
      role: "Design Lead",
      year: "Third Year",
      email: "design@example.com",
    },
  ],
};

export function TeamSection() {
  return (
    <section id="team" className="relative bg-black py-20">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e920_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e920_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeInUp} className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center space-x-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-6 py-2 backdrop-blur-sm">
            <Users className="h-4 w-4 text-cyan-400" />
            <span className="text-sm font-bold text-cyan-300">
              Meet The Team
            </span>
          </div>
          <h2 className="mb-4 text-5xl font-black md:text-6xl lg:text-7xl">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Our Committee
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-cyan-100/70">
            Dedicated individuals working together to advance electronics and telecommunication
            engineering at DJSCE
          </p>
        </motion.div>

        {/* Faculty Advisors */}
        <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="mb-20">
          <h3 className="mb-8 text-center text-3xl font-bold text-white">
            Faculty Advisors
          </h3>
          <div className="flex justify-center">
            {teamMembers.faculty.map((member, idx) => (
              <div
                key={idx}
                className="group relative max-w-sm overflow-hidden rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-950/40 to-blue-950/40 p-8 text-center shadow-lg backdrop-blur-xl transition-all hover:scale-105 hover:shadow-2xl"
              >
                <div className="mb-4 flex justify-center">
                  <div className="h-32 w-32 overflow-hidden rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 p-1">
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-black">
                      <Users className="h-16 w-16 text-neutral-400" />
                    </div>
                  </div>
                </div>
                <h4 className="mb-2 text-xl font-bold text-white">
                  {member.name}
                </h4>
                <p className="mb-1 text-cyan-400">{member.role}</p>
                <p className="text-sm text-cyan-100/60">
                  {member.department}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Core Committee */}
        <motion.div {...fadeInUp} transition={{ delay: 0.4 }}>
          <h3 className="mb-8 text-center text-3xl font-bold text-white">
            Core Committee
          </h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.core.map((member, idx) => (
              <motion.div
                key={idx}
                {...fadeInUp}
                transition={{ delay: 0.1 * idx }}
                className="group relative overflow-hidden rounded-xl border border-cyan-500/20 bg-gradient-to-br from-white/5 to-white/10 p-6 shadow-sm backdrop-blur-sm transition-all hover:scale-105 hover:border-cyan-500/50 hover:shadow-lg"
              >
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-cyan-600/5 blur-2xl transition-all group-hover:bg-cyan-600/10"></div>
                <div className="relative z-10">
                  <div className="mb-4 flex justify-center">
                    <div className="h-24 w-24 overflow-hidden rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 p-1">
                      <div className="flex h-full w-full items-center justify-center rounded-full bg-black">
                        <Users className="h-12 w-12 text-neutral-400" />
                      </div>
                    </div>
                  </div>
                  <h4 className="mb-1 text-center text-lg font-bold text-white">
                    {member.name}
                  </h4>
                  <p className="mb-2 text-center text-sm text-cyan-400">
                    {member.role}
                  </p>
                  <p className="mb-4 text-center text-xs text-cyan-100/60">
                    {member.year}
                  </p>
                  <div className="flex justify-center space-x-2">
                    <a
                      href={`mailto:${member.email}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-cyan-100/60 transition-colors hover:bg-cyan-500 hover:text-white"
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                    <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-cyan-100/60 transition-colors hover:bg-cyan-500 hover:text-white">
                      <Linkedin className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
