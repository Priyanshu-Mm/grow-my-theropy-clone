"use client";

import { motion } from "framer-motion";

export default function LetsChatSection() {
  return (
    <section className="w-full flex justify-center py-24 bg-[#E5E0DA]">
      {/* MAIN WRAPPER */}
      <div
        className="
          w-full max-w-[1245px]
          flex flex-col lg:flex-row
          items-center justify-between
          gap-16
          px-4
        "
      >
        {/* TEXT PART */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="
            w-full lg:w-[40%]
            flex flex-col justify-center
            text-center lg:text-left
          "
        >
          <h2 className="text-[36px] md:text-[42px] lg:text-[48px] font-semibold text-[#223614] leading-tight">
            Hi, I’m Lilac.
          </h2>

          <p className="mt-6 text-[16px] md:text-[18px] text-[#223614] leading-relaxed">
            I’m committed to providing a safe and supportive environment where we
            can explore your thoughts, feelings, and behaviors. With empathy and
            guidance, we’ll work together to navigate the challenges life throws
            your way.
          </p>

          {/* LETS CHAT BUTTON */}
          <button
            className="
              mt-10 w-fit mx-auto lg:mx-0
              border border-[#223614]
              px-8 py-3
              text-[#223614]
              tracking-wide
              transition-all duration-300
              hover:bg-[#223614]
              hover:text-white
              cursor-pointer
            "
          >
            LET’S CHAT →
          </button>
        </motion.div>

        {/* IMAGE PART */}
        <div className="relative w-full lg:w-[60%] flex justify-center lg:justify-end">
          {/* BIG IMAGE */}
          <motion.img
            src="/about-flower-big.jpg"
            alt="Big Image"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
            className="
              w-[260px] h-[676px]
              md:w-[320px] md:h-[460px]
              lg:w-[394px] lg:h-[592px]
              object-cover
              rounded-t-[220px]
            "
          />

          {/* SMALL IMAGE */}
          <motion.img
            src="/about-flower-small.jpg"
            alt="Small Image"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="
              absolute
              bottom-[-50px]
              right-1/3 translate-x-1/2
              lg:right-[-150px] lg:translate-x-0
              w-[200px] h-[200px]
              md:w-[240px] md:h-[240px]
              lg:w-[300px] lg:h-[300px]
              object-cover
              rounded-full
            "
          />
        </div>
      </div>
    </section>
  );
}
