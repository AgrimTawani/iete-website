"use client";
import React from "react";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Youtube, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white dark:border-neutral-800 dark:bg-black">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* About Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 p-2">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="h-full w-full text-white"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <span className="text-lg font-bold text-neutral-900 dark:text-white">
                IETE-ISF DJSCE
              </span>
            </div>
            <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400">
              The Institution of Electronics and Telecommunication Engineers (IETE) Students&apos; Forum
              at DJSCE is dedicated to advancing electronics and telecommunication engineering through
              professional training and skill development.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-neutral-900 dark:text-white">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/#about"
                  className="text-sm text-neutral-600 hover:text-blue-600 dark:text-neutral-400 dark:hover:text-blue-400"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/#events"
                  className="text-sm text-neutral-600 hover:text-blue-600 dark:text-neutral-400 dark:hover:text-blue-400"
                >
                  Events
                </Link>
              </li>
              <li>
                <Link
                  href="/spark"
                  className="text-sm text-neutral-600 hover:text-blue-600 dark:text-neutral-400 dark:hover:text-blue-400"
                >
                  DJ Spark
                </Link>
              </li>
              <li>
                <Link
                  href="/team"
                  className="text-sm text-neutral-600 hover:text-blue-600 dark:text-neutral-400 dark:hover:text-blue-400"
                >
                  Our Team
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-neutral-900 dark:text-white">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-sm text-neutral-600 dark:text-neutral-400">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <span>
                  Dwarkadas J. Sanghvi College of Engineering, Vile Parle (West), Mumbai - 400 056
                </span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-neutral-600 dark:text-neutral-400">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a href="mailto:djsce.extc2020@gmail.com" className="hover:text-blue-600 dark:hover:text-blue-400">
                  djsce.extc2020@gmail.com
                </a>
              </li>
            </ul>

            {/* Social Media */}
            <div className="mt-4 flex space-x-4">
              <a
                href="https://www.facebook.com/djsceiete/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-600 hover:text-blue-600 dark:text-neutral-400 dark:hover:text-blue-400"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/djsce_iete/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-600 hover:text-pink-600 dark:text-neutral-400 dark:hover:text-pink-400"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/djsce-iete/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-600 hover:text-blue-700 dark:text-neutral-400 dark:hover:text-blue-500"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://www.youtube.com/channel/UCDpEU0wLvwZQUHCKwKNe8lw"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-600 hover:text-red-600 dark:text-neutral-400 dark:hover:text-red-500"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-neutral-200 pt-8 dark:border-neutral-800">
          <p className="text-center text-sm text-neutral-600 dark:text-neutral-400">
            © {new Date().getFullYear()} IETE-ISF DJSCE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
