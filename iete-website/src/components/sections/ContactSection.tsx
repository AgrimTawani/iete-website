"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Send, Zap } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: hook up to an actual backend / email service
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="relative bg-black py-20">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#06b6d420_1px,transparent_1px),linear-gradient(to_bottom,#06b6d420_1px,transparent_1px)] bg-[size:3rem_3rem]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_70%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div {...fadeInUp} className="mb-16 text-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="mb-6 inline-flex items-center space-x-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-6 py-2 backdrop-blur-sm"
          >
            <Zap className="h-4 w-4 text-cyan-400" />
            <span className="text-sm font-bold text-cyan-300">Contact Us</span>
          </motion.div>

          <h2 className="mb-4 text-5xl font-black md:text-6xl lg:text-7xl">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-cyan-100/70">
            Have questions or want to collaborate? We&apos;d love to hear from you!
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-semibold text-white/70">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 outline-none backdrop-blur-sm transition-colors focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-white/70">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 outline-none backdrop-blur-sm transition-colors focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold text-white/70">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 outline-none backdrop-blur-sm transition-colors focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30"
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex w-full items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-3.5 font-bold text-white shadow-lg shadow-cyan-500/30 transition-shadow hover:shadow-cyan-500/50"
              >
                <Send className="h-4 w-4" />
                <span>{submitted ? "Message Sent!" : "Send Message"}</span>
              </motion.button>

              {submitted && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-sm text-cyan-400"
                >
                  Thanks for reaching out — we&apos;ll get back to you soon!
                </motion.p>
              )}
            </form>
          </motion.div>

          {/* Map + Address */}
          <motion.div {...fadeInUp} transition={{ delay: 0.4 }} className="flex flex-col">
            <div className="overflow-hidden rounded-xl border border-cyan-500/30">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.7267248345655!2d72.83517731490158!3d19.107479887068973!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9d90e067e5f%3A0x36b0a1c4d74bc2e7!2sDwarkadas%20J.%20Sanghvi%20College%20of%20Engineering!5e0!3m2!1sen!2sin!4v1637564893987!5m2!1sen!2sin"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                className="grayscale transition-all duration-300 hover:grayscale-0"
              ></iframe>
            </div>

            {/* Address below map */}
            <div className="mt-5 flex items-start space-x-3 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
              <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-cyan-400" />
              <p className="text-sm leading-relaxed text-white/60">
                Dwarkadas J. Sanghvi College of Engineering, Plot No. U-15,
                J.V.P.D Scheme, Bhaktivedanta Swami Marg, Vile Parle (West),
                Mumbai&nbsp;-&nbsp;400&nbsp;056
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
