"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const items = [
  {
    title: "Education",
    content:
      "Euphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea."
  },
  {
    title: "Licensure",
    content:
      "Licensed Professional Counselor (LPC). State-approved clinical supervision and continuing education completed."
  },
  {
    title: "Certifications",
    content:
      "Trauma-Informed Care, Cognitive Behavioral Therapy (CBT), Mindfulness-Based Stress Reduction (MBSR)."
  }
];

export default function ProfessionalBackgroundSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="w-full bg-[#C2BFCB] py-28 flex justify-center">
      <div className="max-w-[1245px] mx-auto px-6">

        {/* HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-[34px] md:text-[42px] lg:text-[48px] font-semibold text-[#223614] mb-16 "
        >
          My Professional Background
        </motion.h2>

        {/* CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex flex-col flex "
        >
          {/* TOP LINE */}
          <div className="h-[1px] bg-[#223614]/40 mb-8" />

          {items.map((item, index) => (
            <div key={index} className="border-b border-[#223614]/40 py-8">

              {/* HEADER */}
              <button
                onClick={() =>
                  setActiveIndex(activeIndex === index ? null : index)
                }
                className="w-full flex items-center gap-6 text-left"
              >
                {/* ICON */}
                <span className="text-[32px] font-light leading-none text-[#223614] cursor-pointer">
                  {activeIndex === index ? "−" : "+"}
                </span>

                {/* TITLE */}
                <span className="text-[20px] md:text-[22px] text-[#223614]">
                  {item.title}
                </span>
              </button>

              {/* CONTENT */}
              {activeIndex === index && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="mt-5 ml-[56px] max-w-[720px] text-[15px] md:text-[16px] leading-relaxed text-[#223614]"
                >
                  {item.content}
                </motion.p>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
