"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import SpecIcon from "@/components/ui/SpecIcon";
import { SPECS } from "@/lib/constants";

export default function Specifications() {
  return (
    <section id="specs" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-deep-black via-space-gray/30 to-deep-black" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-electric-blue/5 blur-[100px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Technical Excellence"
          title="Engineered Beyond Limits"
          subtitle="Every specification pushes the boundary of what's possible"
          className="mb-16 md:mb-24"
        />

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
          data-scroll-stagger
        >
          {SPECS.map((spec) => (
            <motion.div
              key={spec.title}
              data-stagger-item
              className="glass-strong rounded-2xl p-6 md:p-8 metallic-border group cursor-default"
              whileHover={{
                y: -8,
                boxShadow: "0 0 60px rgba(59, 130, 246, 0.2)",
              }}
              transition={{ duration: 0.4 }}
            >
              <div className="mb-6">
                <SpecIcon name={spec.icon} />
              </div>

              <div className="text-3xl md:text-4xl font-semibold text-gradient-blue mb-2">
                {spec.suffix === "TB" || spec.suffix === "K" || spec.suffix === "Hz" || spec.suffix === "mAh" || spec.suffix === "MP" ? (
                  <>
                    <AnimatedCounter value={spec.value} />
                    {spec.suffix}
                  </>
                ) : spec.suffix === "/7" ? (
                  <>
                    <AnimatedCounter value={spec.value} />
                    {spec.suffix}
                  </>
                ) : (
                  <>
                    <AnimatedCounter value={spec.value} suffix={spec.suffix} />
                  </>
                )}
              </div>

              <h3 className="text-lg font-medium text-soft-white mb-1">{spec.title}</h3>
              <p className="text-sm text-titanium-light/50 font-light">{spec.label}</p>

              <div className="mt-6 h-px w-full bg-gradient-to-r from-electric-blue/30 via-purple-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
