"use client";

import { motion } from "framer-motion";

export default function LiveFulfilling() {
  return (
    <section className="w-full bg-[#E5E0DA] py-20 sm:py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row items-center gap-14 lg:gap-20">

          {/* LEFT SIDE – TEXT */}
          <motion.div
            className="w-full md:w-[45%] text-center md:text-left"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2
              className="
                text-3xl 
                sm:text-4xl 
                md:text-5xl 
                font-semibold 
                mb-6 
                sm:mb-8 
                leading-tight
              "
            >
              Live a fulfilling life.
            </h2>

            <p
              className="
                text-gray-700 
                text-sm 
                sm:text-base 
                md:text-lg 
                leading-relaxed 
                max-w-md 
                mx-auto 
                md:mx-0
              "
            >
              Life can be challenging—especially when you're trying to balance
              your personal and professional life. It's easy to feel like
              you're alone in facing these challenges, but I want you to know
              that I'm here to help.
            </p>

            {/* Divider + CTA */}
            <div className="mt-14 sm:mt-16 flex flex-col items-center md:items-start">
              <div className="w-full h-[1px] bg-gray-400 mb-6"></div>

              <button
                className="
                  uppercase 
                  tracking-widest 
                  text-xs 
                  sm:text-sm 
                  font-medium 
                  text-gray-700 
                  hover:text-black 
                  transition
                "
              >
                Get in touch →
              </button>
            </div>
          </motion.div>

          {/* RIGHT SIDE – IMAGE */}
          <motion.div
            className="w-full md:w-[55%]"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div
              className="
                w-full 
                h-[300px] 
                sm:h-[420px] 
                md:h-[520px] 
                lg:h-[620px] 
                overflow-hidden
              "
            >
              <img
                src="/live-fulfilling.jpg"
                alt="Live a fulfilling life"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
