"use client";

import { motion } from "framer-motion";
import { FOOTER_LINKS } from "@/lib/constants";
import ClientOnly from "@/components/ui/ClientOnly";
import { roundDuration, seededPercent, seededRange } from "@/lib/seededRandom";

const FOOTER_PARTICLE_SEED = 271;

const socialIcons = [
  { name: "Twitter", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
  { name: "Instagram", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" },
  { name: "YouTube", path: "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Cinematic ending */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden py-32">
        <div className="absolute inset-0 bg-gradient-to-t from-electric-blue/10 via-deep-black to-deep-black" />

        {/* Floating particles — client-only to avoid Framer Motion hydration mismatches */}
        <ClientOnly>
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-electric-blue/60"
              style={{
                left: seededPercent(FOOTER_PARTICLE_SEED, i, 0, 100),
                top: seededPercent(FOOTER_PARTICLE_SEED, i + 50, 0, 100),
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: roundDuration(
                  seededRange(FOOTER_PARTICLE_SEED, i + 100, 4, 7)
                ),
                repeat: Infinity,
                delay: roundDuration(seededRange(FOOTER_PARTICLE_SEED, i + 150, 0, 2)),
              }}
            />
          ))}
        </ClientOnly>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="relative z-10 text-center px-6"
        >
          <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold tracking-tighter text-gradient glow-text leading-none">
            The Future
            <br />
            Has Arrived
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-8 text-titanium-light/50 text-lg tracking-wide"
          >
            iPhone 17 Pro Max · Designed for Tomorrow
          </motion.p>
        </motion.div>
      </section>

      {/* Footer links */}
      <div className="border-t border-white/5 bg-space-gray/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <div className="col-span-2 md:col-span-1">
              <span className="text-xl font-semibold text-gradient">iPhone 17</span>
              <p className="mt-3 text-sm text-titanium-light/50 font-light max-w-xs">
                A conceptual showcase of premium UI/UX design. Not affiliated with Apple Inc.
              </p>
              <div className="mt-6 flex gap-4">
                {socialIcons.map((social) => (
                  <motion.a
                    key={social.name}
                    href="#"
                    aria-label={social.name}
                    className="w-10 h-10 rounded-full glass flex items-center justify-center text-titanium-light/60 hover:text-electric-glow hover:border-electric-blue/30 transition-colors"
                    whileHover={{ scale: 1.1, y: -2 }}
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                      <path d={social.path} />
                    </svg>
                  </motion.a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-soft-white mb-4 tracking-wide">Product</h4>
              <ul className="space-y-3">
                {FOOTER_LINKS.product.map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="text-sm text-titanium-light/50 hover:text-electric-glow transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-medium text-soft-white mb-4 tracking-wide">Company</h4>
              <ul className="space-y-3">
                {FOOTER_LINKS.company.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-titanium-light/50 hover:text-electric-glow transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-medium text-soft-white mb-4 tracking-wide">Legal</h4>
              <ul className="space-y-3">
                {FOOTER_LINKS.legal.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-titanium-light/50 hover:text-electric-glow transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Awadh Technology attribution & disclaimer */}
          <div className="mt-14 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-6 md:px-8 md:py-7 text-center">
            <p className="text-sm md:text-base font-medium text-soft-white tracking-wide">
              Created by{" "}
              <span className="text-gradient-blue">Awadh Technology Teams</span>
            </p>
            <p className="mt-2 text-xs md:text-sm text-titanium-light/55 font-light max-w-2xl mx-auto leading-relaxed">
              We are not promoting the product. This is a conceptual UI/UX portfolio
              demonstration only — not affiliated with Apple Inc. or any official
              product launch.
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-titanium/40 text-center md:text-left">
              © {new Date().getFullYear()} Awadh Technology · iPhone 17 Pro Max Showcase.
              All rights reserved.
            </p>
            <p className="text-xs text-titanium/40 text-center md:text-right">
              Crafted with React · Three.js · Framer Motion · GSAP
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
