"use client";
import React, { useCallback } from "react";
import { useRouter } from "next/navigation";
import { Facebook, Instagram, Linkedin, Youtube, Mail, MapPin, Zap } from "lucide-react";

export function Footer() {
  const router = useRouter();

  const scrollToSection = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (!href.startsWith("#")) {
      router.push(href);
      return;
    }
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else if (targetId === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [router]);

  const links = [
    { label: "Events", href: "#events" },
    { label: "Core", href: "#team" },
    { label: "DJS Arya", href: "/arya" },
    { label: "DJS Antariksh", href: "/antariksh" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="relative border-t border-white/10 bg-black">
      {/* Subtle top glow */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3">
              <div className="rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 p-2 shadow-lg shadow-cyan-500/30">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-black text-white">IETE-ISF</span>
                <span className="ml-2 text-sm font-medium text-cyan-400">DJSCE</span>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/50">
              The Institution of Electronics and Telecommunication Engineers Students&apos; Forum
              at DJSCE — advancing electronics and telecommunication engineering through
              professional training and innovation.
            </p>

            {/* Social Media */}
            <div className="mt-6 flex space-x-3">
              {[
                { href: "https://www.facebook.com/djsceiete/", icon: Facebook },
                { href: "https://www.instagram.com/djsce_iete/", icon: Instagram },
                { href: "https://www.linkedin.com/company/djsce-iete/", icon: Linkedin },
                { href: "https://www.youtube.com/channel/UCDpEU0wLvwZQUHCKwKNe8lw", icon: Youtube },
              ].map(({ href, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white/40 transition-all hover:border-cyan-500/50 hover:text-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/30">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={(e) => scrollToSection(e, href)}
                    className="text-sm text-white/50 transition-colors hover:text-cyan-400 cursor-pointer"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/30">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2.5 text-sm text-white/50">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-500/60" />
                <span>
                  D.J. Sanghvi College of Engineering, Vile Parle (W), Mumbai&nbsp;-&nbsp;400&nbsp;056
                </span>
              </li>
              <li className="flex items-center space-x-2.5 text-sm text-white/50">
                <Mail className="h-4 w-4 flex-shrink-0 text-cyan-500/60" />
                <a href="mailto:djsce.extc2020@gmail.com" className="transition-colors hover:text-cyan-400">
                  djsce.extc2020@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-white/5 pt-8">
          <p className="text-center text-xs text-white/30">
            © {new Date().getFullYear()} IETE-ISF DJSCE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
