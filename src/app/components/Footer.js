"use client";

import { motion } from "framer-motion";

export default function FooterSection() {
  return (
    <footer className="w-full bg-[#E5E0DA] text-[#223614]">

      {/* TOP DIVIDER */}
      <div className="h-[1px] bg-[#223614]/30 w-full" />

      <div className="max-w-[1245px] mx-auto px-6 py-16">

        {/* POLICY LINKS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="
            flex flex-col items-center
            text-[12px]
            text-center
            gap-3
          "
        >
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            <a href="#" className="underline underline-offset-4">
              Privacy & Cookies Policy
            </a>

            <a href="#" className="underline underline-offset-4">
              Good Faith Estimate
            </a>

            <a href="#" className="underline underline-offset-4">
              Website Terms & Conditions
            </a>

            <a href="#">
              Disclaimer
            </a>
          </div>

          {/* 👇 DISCLAIMER KE BAAD NEXT LINE */}
          <p className="opacity-70">
            Website Template Credits:<a href="#" className="underline underline-offset-4"> Go Bloom Creative</a>
          </p>
        </motion.div>

        {/* 👇 COPYRIGHT WITH EXTRA TOP SPACE */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          viewport={{ once: true }}
          className="
            mt-14
            text-center
            text-[14px]
            opacity-70
          "
        >
          © 2024 Your Business Name Here, LLC. All Rights Reserved.
        </motion.p>

      </div>
    </footer>
  );
}
