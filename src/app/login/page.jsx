"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function LoginPage() {
  return (
    <section className="min-h-screen bg-[#FBF6F1] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="
          w-full max-w-md
          bg-white
          rounded-2xl
          shadow-lg
          px-8 py-12
          text-center
        "
      >
        {/* HEADING */}
        <h1 className="text-[32px] font-semibold text-[#223614] mb-4">
          Client Portal
        </h1>

        {/* SUBTEXT */}
        <p className="text-sm text-[#223614]/70 mb-10">
          Login or sign up will be available here soon.
        </p>

        {/* BUTTONS */}
        <div className="flex flex-col gap-4">
          <button
            className="
              w-full py-3
              rounded-full
              bg-[#223614]
              text-white
              text-sm
              hover:opacity-90
              transition
            "
          >
            Login (Coming Soon)
          </button>

          <button
            className="
              w-full py-3
              rounded-full
              border border-[#223614]
              text-[#223614]
              text-sm
              hover:bg-[#223614]/5
              transition
            "
          >
            Sign Up (Coming Soon)
          </button>
        </div>

        {/* BACK LINK */}
        <Link
          href="/contact"
          className="inline-block mt-10 text-sm text-[#223614] underline"
        >
          ← Back to Contact
        </Link>
      </motion.div>
    </section>
  );
}
