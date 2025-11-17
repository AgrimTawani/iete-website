"use client";
import React from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white pt-16 dark:bg-black">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="mb-16 text-center">
            <h1 className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-5xl font-bold text-transparent">
              Get In Touch
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
              Have questions or want to collaborate? We&apos;d love to hear from you!
            </p>
          </motion.div>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Information */}
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
              <h2 className="mb-8 text-3xl font-bold text-neutral-900 dark:text-white">
                Contact Information
              </h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-neutral-900 dark:text-white">
                      Location
                    </h3>
                    <p className="text-neutral-600 dark:text-neutral-400">
                      Dwarkadas J. Sanghvi College of Engineering
                      <br />
                      Plot No. U-15, J.V.P.D Scheme
                      <br />
                      Bhaktivedanta Swami Marg
                      <br />
                      Vile Parle (West), Mumbai - 400 056
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-green-600 text-white">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-neutral-900 dark:text-white">Email</h3>
                    <a
                      href="mailto:djsce.extc2020@gmail.com"
                      className="text-blue-600 hover:underline dark:text-blue-400"
                    >
                      djsce.extc2020@gmail.com
                    </a>
                  </div>
                </div>

                {/* Social Media */}
                <div>
                  <h3 className="mb-4 font-semibold text-neutral-900 dark:text-white">
                    Connect With Us
                  </h3>
                  <div className="flex space-x-4">
                    <a
                      href="https://www.facebook.com/djsceiete/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600 text-white transition-transform hover:scale-110"
                    >
                      <Facebook className="h-6 w-6" />
                    </a>
                    <a
                      href="https://www.instagram.com/djsce_iete/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-12 w-12 items-center justify-center rounded-lg bg-pink-600 text-white transition-transform hover:scale-110"
                    >
                      <Instagram className="h-6 w-6" />
                    </a>
                    <a
                      href="https://www.linkedin.com/company/djsce-iete/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-700 text-white transition-transform hover:scale-110"
                    >
                      <Linkedin className="h-6 w-6" />
                    </a>
                    <a
                      href="https://www.youtube.com/channel/UCDpEU0wLvwZQUHCKwKNe8lw"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-600 text-white transition-transform hover:scale-110"
                    >
                      <Youtube className="h-6 w-6" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div {...fadeInUp} transition={{ delay: 0.4 }}>
              <h2 className="mb-8 text-3xl font-bold text-neutral-900 dark:text-white">
                Find Us Here
              </h2>
              <div className="overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.7267248345655!2d72.83517731490158!3d19.107479887068973!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9d90e067e5f%3A0x36b0a1c4d74bc2e7!2sDwarkadas%20J.%20Sanghvi%20College%20of%20Engineering!5e0!3m2!1sen!2sin!4v1637564893987!5m2!1sen!2sin"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  className="grayscale hover:grayscale-0 transition-all duration-300"
                ></iframe>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
