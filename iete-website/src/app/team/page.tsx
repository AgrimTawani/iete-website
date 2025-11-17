"use client";
import React from "react";
import { motion } from "framer-motion";
import { Users, Mail, Linkedin, Github } from "lucide-react";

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

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-white pt-16 dark:bg-black">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="mb-16 text-center">
            <div className="mb-4 inline-flex items-center space-x-2 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 dark:border-neutral-800 dark:bg-neutral-900">
              <Users className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                Meet The Team
              </span>
            </div>
            <h1 className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-5xl font-bold text-transparent">
              Our Committee
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
              Dedicated individuals working together to advance electronics and telecommunication
              engineering at DJSCE
            </p>
          </motion.div>

          {/* Faculty Advisors */}
          <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="mb-20">
            <h2 className="mb-8 text-center text-3xl font-bold text-neutral-900 dark:text-white">
              Faculty Advisors
            </h2>
            <div className="flex justify-center">
              {teamMembers.faculty.map((member, idx) => (
                <div
                  key={idx}
                  className="group relative max-w-sm overflow-hidden rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-lg transition-all hover:scale-105 hover:shadow-2xl dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className="mb-4 flex justify-center">
                    <div className="h-32 w-32 overflow-hidden rounded-full bg-gradient-to-br from-blue-600 to-purple-600 p-1">
                      <div className="flex h-full w-full items-center justify-center rounded-full bg-white dark:bg-neutral-900">
                        <Users className="h-16 w-16 text-neutral-400" />
                      </div>
                    </div>
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-neutral-900 dark:text-white">
                    {member.name}
                  </h3>
                  <p className="mb-1 text-blue-600 dark:text-blue-400">{member.role}</p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {member.department}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Core Committee */}
          <motion.div {...fadeInUp} transition={{ delay: 0.4 }}>
            <h2 className="mb-8 text-center text-3xl font-bold text-neutral-900 dark:text-white">
              Core Committee
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {teamMembers.core.map((member, idx) => (
                <motion.div
                  key={idx}
                  {...fadeInUp}
                  transition={{ delay: 0.1 * idx }}
                  className="group relative overflow-hidden rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition-all hover:scale-105 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-blue-600/5 blur-2xl transition-all group-hover:bg-blue-600/10"></div>
                  <div className="relative z-10">
                    <div className="mb-4 flex justify-center">
                      <div className="h-24 w-24 overflow-hidden rounded-full bg-gradient-to-br from-blue-600 to-purple-600 p-1">
                        <div className="flex h-full w-full items-center justify-center rounded-full bg-white dark:bg-neutral-900">
                          <Users className="h-12 w-12 text-neutral-400" />
                        </div>
                      </div>
                    </div>
                    <h3 className="mb-1 text-center text-lg font-bold text-neutral-900 dark:text-white">
                      {member.name}
                    </h3>
                    <p className="mb-2 text-center text-sm text-blue-600 dark:text-blue-400">
                      {member.role}
                    </p>
                    <p className="mb-4 text-center text-xs text-neutral-600 dark:text-neutral-400">
                      {member.year}
                    </p>
                    <div className="flex justify-center space-x-2">
                      <a
                        href={`mailto:${member.email}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-100 text-neutral-600 transition-colors hover:bg-blue-600 hover:text-white dark:bg-neutral-800 dark:text-neutral-400"
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                      <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-100 text-neutral-600 transition-colors hover:bg-blue-600 hover:text-white dark:bg-neutral-800 dark:text-neutral-400">
                        <Linkedin className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Join Us CTA */}
          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.8 }}
            className="mt-20 rounded-2xl border border-neutral-200 bg-gradient-to-r from-blue-50 to-purple-50 p-12 text-center dark:border-neutral-800 dark:from-blue-950/20 dark:to-purple-950/20"
          >
            <h2 className="mb-4 text-3xl font-bold text-neutral-900 dark:text-white">
              Want to Join Our Team?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
              We&apos;re always looking for passionate students who want to make a difference in the field
              of electronics and telecommunication engineering.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center space-x-2 rounded-lg bg-blue-600 px-8 py-3 font-medium text-white transition-all hover:scale-105 hover:bg-blue-700"
            >
              <span>Get In Touch</span>
              <Mail className="h-5 w-5" />
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
