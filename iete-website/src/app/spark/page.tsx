"use client";
import React from "react";
import { motion } from "framer-motion";
import { Trophy, Calendar, Users, FileText, ExternalLink } from "lucide-react";
import { Vortex } from "@/components/ui/vortex";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const sparkYears = [
  { year: "2018", link: "/spark/2018" },
  { year: "2017", link: "/spark/2017" },
  { year: "2016", link: "/spark/2016" },
  { year: "2015", link: "/spark/2015" },
  { year: "2014", link: "/spark/2014" },
  { year: "2013", link: "/spark/2013" },
  { year: "2012", link: "/spark/2012" },
];

export default function SparkPage() {
  return (
    <main className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full overflow-hidden">
        <Vortex
          backgroundColor="transparent"
          className="flex items-center justify-center px-2 py-4 md:px-10"
        >
          <div className="relative z-50 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-4 inline-flex items-center space-x-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 backdrop-blur-sm"
            >
              <Trophy className="h-5 w-5 text-orange-400" />
              <span className="text-sm font-medium text-white">National Level Competition</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-6 text-5xl font-bold text-white md:text-7xl"
            >
              DJ Spark
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mx-auto max-w-2xl text-lg text-white/80 md:text-xl"
            >
              Igniting Innovation, Empowering Engineers
            </motion.p>
          </div>
        </Vortex>
      </section>

      {/* About DJ Spark */}
      <section className="bg-white py-20 dark:bg-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="mb-16 text-center">
            <h2 className="mb-6 text-4xl font-bold text-neutral-900 dark:text-white">
              About DJ Spark
            </h2>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
              DJ Spark is a National Level project competition organized by IETE-SF of Department Of
              Electronics And Telecommunication of Dwarkadas J. Sanghvi College Of Engineering. The
              competition aims at rekindling an Engineer&apos;s ever present thirst to make, to build, to
              innovate, and to conquer.
            </p>
            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
              It brings together Engineering students from all over Maharashtra inviting them to
              demonstrate their projects and compete with one another giving them all a common platform.
            </p>
          </motion.div>

          {/* Features */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: <FileText className="h-8 w-8" />,
                title: "IEEE Format Papers",
                description: "Projects submitted in IEEE two-column format",
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: "Expert Review",
                description: "Eminent personalities from academia and industry",
              },
              {
                icon: <Trophy className="h-8 w-8" />,
                title: "Live Demonstrations",
                description: "Shortlisted projects demonstrated on competition day",
              },
              {
                icon: <Calendar className="h-8 w-8" />,
                title: "Annual Event",
                description: "Conducted successfully since 2012",
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                {...fadeInUp}
                transition={{ delay: idx * 0.1 }}
                className="group rounded-xl border border-neutral-200 bg-neutral-50 p-6 transition-all hover:scale-105 hover:border-orange-500 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900"
              >
                <div className="mb-4 text-orange-500">{feature.icon}</div>
                <h3 className="mb-2 text-lg font-semibold text-neutral-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Editions */}
      <section className="bg-neutral-50 py-20 dark:bg-neutral-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-neutral-900 dark:text-white">
              Past Editions
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400">
              Explore DJ Spark through the years
            </p>
          </motion.div>

          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.2 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {sparkYears.map((item, idx) => (
              <motion.a
                key={item.year}
                href={item.link}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative overflow-hidden rounded-xl border border-neutral-200 bg-white p-8 text-center shadow-sm transition-all hover:shadow-xl dark:border-neutral-800 dark:bg-neutral-900"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-pink-500/10 opacity-0 transition-opacity group-hover:opacity-100"></div>
                <div className="relative z-10">
                  <Calendar className="mx-auto mb-4 h-12 w-12 text-orange-500" />
                  <h3 className="mb-2 text-3xl font-bold text-neutral-900 dark:text-white">
                    {item.year}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    DJ Spark {item.year}
                  </p>
                  <div className="mt-4 flex items-center justify-center space-x-2 text-orange-500 opacity-0 transition-opacity group-hover:opacity-100">
                    <span className="text-sm font-medium">View Details</span>
                    <ExternalLink className="h-4 w-4" />
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
