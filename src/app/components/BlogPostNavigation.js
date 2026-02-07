"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function BlogPostNavigation({ prev, next }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mt-24 flex justify-between items-center"
    >
      {/* PREVIOUS BUTTON */}
      {prev ? (
        <Link
          href={prev.href}
          className="flex items-center gap-3 text-xl hover:opacity-70 transition"
        >
          <span className="text-2xl">←</span>
          <span>{prev.label}</span>
        </Link>
      ) : (
        <div /> // empty space to keep layout balanced
      )}

      {/* NEXT BUTTON */}
      {next && (
        <Link
          href={next.href}
          className="flex items-center gap-3 text-xl hover:opacity-70 transition"
        >
          <span>{next.label}</span>
          <span className="text-2xl">→</span>
        </Link>
      )}
    </motion.div>
  );
}
