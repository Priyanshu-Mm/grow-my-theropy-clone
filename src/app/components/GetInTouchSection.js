"use client";

import { motion } from "framer-motion";

export default function GetInTouchSection() {
  return (
    <section className="w-full bg-[#7E7B46] py-32 px-6">
      <div className="max-w-[1200px] mx-auto flex justify-center">
        <div className="max-w-[620px] text-center">

          {/* HEADING */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-[36px] md:text-[44px] font-semibold text-[#FBF6F1] mb-8"
          >
            Get started today.
          </motion.h2>

          {/* SUB TEXT */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            viewport={{ once: true }}
            className="text-[16px] md:text-[17px] leading-relaxed text-[#FBF6F1]/90 mb-12"
          >
            Ready to take the first step towards a happier, healthier you?
            <br />
            Contact me to book your first session. I look forward to starting
            this therapeutic journey with you.
          </motion.p>

          {/* GET IN TOUCH BUTTON */}
          <motion.a
            href="/contact"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            whileHover={{ x: 6 }}
            className="
              inline-flex items-center gap-3
              border border-[#FBF6F1]
              px-7 py-1
              text-[8px] tracking-widest uppercase
              text-[#FBF6F1]
              transition-all duration-300
              hover:bg-[#FBF6F1] hover:text-[#7a7f63]
            "
          >
            Get in touch
            <span className="text-[15px]">→</span>
          </motion.a>

        </div>
      </div>
    </section>
  );
}
