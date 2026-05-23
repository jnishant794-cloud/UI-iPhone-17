"use client";

import { motion } from "framer-motion";

interface FloatingKeywordProps {
  text: string;
  index: number;
  total: number;
  radius?: number;
}

export default function FloatingKeyword({
  text,
  index,
  total,
  radius = 280,
}: FloatingKeywordProps) {
  const angle = (index / total) * 360;
  const delay = index * 0.15;

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 pointer-events-none"
      style={{
        width: radius * 2,
        height: radius * 2,
        marginLeft: -radius,
        marginTop: -radius,
      }}
      initial={{ opacity: 0, scale: 0.8, rotate: angle }}
      animate={{ opacity: 1, scale: 1, rotate: angle + 360 }}
      transition={{
        opacity: { duration: 1, delay: 1.2 + delay },
        scale: { duration: 1, delay: 1.2 + delay },
        rotate: {
          duration: 80 + index * 12,
          repeat: Infinity,
          ease: "linear",
        },
      }}
    >
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2"
        style={{ transform: `rotate(${-angle}deg)` }}
      >
        <motion.span
          className="glass px-4 py-2 rounded-full text-xs md:text-sm font-medium text-soft-white/90 whitespace-nowrap tracking-wide"
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 4 + index * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.5,
          }}
        >
          {text}
        </motion.span>
      </div>
    </motion.div>
  );
}
