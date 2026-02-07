"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function ContactAccountSection() {
  return (
    <section className="w-full bg-[#F6F8F5] py-32">
      <div
        className="
          max-w-[1215px]
          mx-auto
          px-6 md:px-12
          min-h-[903px]
          flex flex-col
          items-center
          justify-center
          text-center
        "
      >
        {/* HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-[42px] sm:text-[52px] lg:text-[64px] font-semibold mb-6"
        >
          Book an appointment.
        </motion.h2>

        {/* PARAGRAPH */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          className="max-w-xl text-[16px] sm:text-[17px] leading-relaxed mb-16"
        >
          Add some text here if you like, and add your scheduling widget below
          (you can get one by signing up for a scheduling account through
          Squarespace, the top-tier plan is HIPAA compliant OR you can use your
          client portal).
        </motion.p>

        {/* WHITE CARD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="
            bg-white
            w-full
            max-w-[520px]
            px-10
            py-14
            rounded-md
            shadow-sm
            mb-30
            mt-35
          "
        >
          <h3 className="text-[22px] sm:text-[24px] font-semibold mb-4">
            This page is not active
          </h3>

          <p className="text-[14px] sm:text-[15px] leading-relaxed mb-8 text-[#444]">
            If you’re the owner, please log into your account to start a free
            trial or subscribe.
          </p>

          {/* BUTTON */}
          <Link href="/login">
            <button
              className="
                bg-[#223614]
                text-white
                px-8
                py-3
                rounded-sm
                text-[14px]
                font-medium
                hover:opacity-90
                transition
              "
            >
              Go to Account
            </button>
          </Link>
        </motion.div>

        {/* POWERED BY */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-[13px] mb-1 text-[#555]">
            Powered by
          </p>
          <p className="text-[14px] font-semibold tracking-wide">
            acuity:scheduling
          </p>
        </motion.div>
      </div>
    </section>
  );
}
