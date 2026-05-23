"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Pricing() {
  return (
    <section id="pricing" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-deep-black via-space-gray/20 to-deep-black" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-purple-accent/10 blur-[120px]" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <SectionHeading
          eyebrow="Own the Future"
          title="iPhone 17 Pro Max"
          subtitle="The most advanced iPhone ever created"
        />

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-16 relative"
          data-scroll-reveal
        >
          <div className="glass-strong rounded-3xl p-10 md:p-16 text-center metallic-border glow-blue max-w-xl mx-auto">
            <p className="text-titanium-light/60 text-sm tracking-[0.3em] uppercase mb-4">
              Starting at
            </p>
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-2xl text-titanium-light/80">$</span>
              <motion.span
                className="text-6xl md:text-8xl font-semibold text-gradient tracking-tight"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 80, delay: 0.3 }}
              >
                1999
              </motion.span>
            </div>
            <p className="mt-4 text-titanium-light/50 text-sm font-light">
              Or from $83.29/mo. for 24 mo.*
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="#"
                className="relative px-8 py-4 rounded-full bg-soft-white text-deep-black font-semibold text-sm tracking-wide overflow-hidden group"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10">Pre Order Now</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-electric-blue to-purple-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <span className="absolute inset-0 flex items-center justify-center text-soft-white opacity-0 group-hover:opacity-100 transition-opacity font-semibold text-sm z-20">
                  Pre Order Now
                </span>
              </motion.a>

              <motion.a
                href="#device"
                className="px-8 py-4 rounded-full glass text-soft-white font-medium text-sm tracking-wide border border-white/10 hover:border-electric-blue/50 transition-colors"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Explore Future
              </motion.a>
            </div>
          </div>

          {/* Floating decorative elements */}
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -top-6 -right-6 w-24 h-24 rounded-2xl glass opacity-60 hidden md:block"
          />
          <motion.div
            animate={{ y: [0, 12, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, delay: 1 }}
            className="absolute -bottom-4 -left-8 w-20 h-20 rounded-full border border-electric-blue/20 hidden md:block"
          />
        </motion.div>
      </div>
    </section>
  );
}
