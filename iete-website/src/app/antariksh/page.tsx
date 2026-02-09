"use client";
import React from "react";
import { motion } from "framer-motion";
import { Globe, Users, Trophy, Mail, Linkedin, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { SpotlightCard, GlowingCard } from "@/components/ui/spotlight-card";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const coreTeam = [
  { name: "Lorem Ipsum", role: "Team Lead", year: "Final Year", email: "lorem@example.com" },
  { name: "Lorem Ipsum", role: "Technical Head", year: "Third Year", email: "lorem@example.com" },
  { name: "Lorem Ipsum", role: "Mechanical Head", year: "Third Year", email: "lorem@example.com" },
  { name: "Lorem Ipsum", role: "Electronics Head", year: "Third Year", email: "lorem@example.com" },
  { name: "Lorem Ipsum", role: "Software Head", year: "Final Year", email: "lorem@example.com" },
  { name: "Lorem Ipsum", role: "Operations Head", year: "Third Year", email: "lorem@example.com" },
];

const achievements = [
  {
    title: "Lorem Ipsum Competition 2025",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    title: "Lorem Ipsum Competition 2024",
    description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    title: "Lorem Ipsum Competition 2023",
    description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
  {
    title: "Lorem Ipsum Competition 2022",
    description: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
];

export default function AntarikshPage() {
  return (
    <main className="min-h-screen bg-black">
      {/* Hero */}
      <section className="relative overflow-hidden py-32 md:py-40">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#6366f120_1px,transparent_1px),linear-gradient(to_bottom,#6366f120_1px,transparent_1px)] bg-[size:3rem_3rem]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_70%)]" />
        <div className="absolute left-1/2 top-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-12 flex justify-center">
            <Link href="/" className="group inline-flex items-center space-x-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-5 py-2 text-sm font-semibold text-indigo-300 backdrop-blur-sm transition-all hover:border-indigo-500/50 hover:bg-indigo-500/20">
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              <span>Back to Home</span>
            </Link>
          </motion.div>

          <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }} className="mb-8 inline-flex rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 p-5 shadow-2xl shadow-indigo-500/40">
            <Globe className="h-14 w-14 text-white md:h-20 md:w-20" />
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-6 text-5xl font-black md:text-7xl lg:text-8xl">
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">DJS Antariksh</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mx-auto max-w-3xl text-lg leading-relaxed text-indigo-100/70 md:text-xl">
            The Mars Rover team under IETE-ISF DJSCE. DJS Antariksh designs and builds Mars rover prototypes capable of traversing rugged terrain, performing soil analysis, autonomous navigation, and completing science tasks — competing in rover challenges at the national and international level.
          </motion.p>
        </div>
      </section>

      {/* Overview */}
      <section className="relative py-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#6366f110_1px,transparent_1px),linear-gradient(to_bottom,#6366f110_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp}>
            <h2 className="mb-6 text-4xl font-black text-white md:text-5xl">Overview</h2>
            <div className="space-y-4 text-lg leading-relaxed text-white/60">
              <p>
                DJS Antariksh is the Mars Rover team of DJSCE under IETE-ISF. The team builds rover prototypes designed to operate in Mars-like terrain — equipped with robotic arms for soil collection, autonomous navigation systems, and onboard science modules for geological analysis. The rover is built to compete in challenges that simulate real Mars exploration missions.
              </p>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p>
              <p>
                Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Team */}
      <section className="relative py-20">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-black text-white md:text-5xl">Core Team</h2>
            <p className="text-lg text-indigo-100/60">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreTeam.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-xl border border-indigo-500/20 bg-gradient-to-br from-white/5 to-white/10 p-6 backdrop-blur-sm transition-all hover:border-indigo-500/50 hover:shadow-lg"
              >
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-indigo-600/5 blur-2xl transition-all group-hover:bg-indigo-600/10" />
                <div className="relative z-10">
                  <div className="mb-4 flex justify-center">
                    <div className="h-20 w-20 overflow-hidden rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 p-1">
                      <div className="flex h-full w-full items-center justify-center rounded-full bg-black">
                        <Users className="h-10 w-10 text-neutral-400" />
                      </div>
                    </div>
                  </div>
                  <h4 className="mb-1 text-center text-lg font-bold text-white">{member.name}</h4>
                  <p className="mb-1 text-center text-sm text-indigo-400">{member.role}</p>
                  <p className="mb-4 text-center text-xs text-indigo-100/50">{member.year}</p>
                  <div className="flex justify-center space-x-2">
                    <a href={`mailto:${member.email}`} className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-white/50 transition-colors hover:bg-indigo-500 hover:text-white">
                      <Mail className="h-4 w-4" />
                    </a>
                    <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-white/50 transition-colors hover:bg-indigo-500 hover:text-white">
                      <Linkedin className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="relative py-20">
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-black text-white md:text-5xl">Achievements</h2>
            <p className="text-lg text-indigo-100/60">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </motion.div>

          <div className="space-y-6">
            {achievements.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <GlowingCard glowClassName="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600">
                  <SpotlightCard className="relative overflow-hidden rounded-xl border border-indigo-500/20 bg-gradient-to-br from-indigo-950/20 to-violet-950/20 p-6 backdrop-blur-xl">
                    <div className="flex items-start space-x-4">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600">
                        <Trophy className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="mb-2 text-xl font-bold text-white">{item.title}</h3>
                        <p className="text-white/60">{item.description}</p>
                      </div>
                    </div>
                  </SpotlightCard>
                </GlowingCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
