"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "Do you take insurance?",
    answer: "Answer goes here."
  },
  {
    question: "What are your rates?",
    answer: "Answer goes here."
  },
  {
    question: "Do you have any openings?",
    answer: "Answer goes here."
  }
];

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="w-full flex justify-center bg-[#E5E0DA] py-24">
      <div className="w-full max-w-[1245px] flex flex-col lg:flex-row gap-20 px-6">

        {/* IMAGE PART */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex justify-center lg:justify-start lg:w-[60%]"
        >
          <img
            src="/faq.jpg"
            alt="FAQ Image"
            className="
              w-full max-w-[500px]
              h-[420px] sm:h-[580px] lg:h-[719px]
              object-cover
              rounded-tl-[260px]
              rounded-tr-[260px]
            "
          />
        </motion.div>

        {/* FAQ CONTENT */}
        <div className="w-full lg:w-[40%] flex flex-col justify-center text-[#223614]">

          {/* HEADING */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-[36px] md:text-[42px] font-semibold mb-12"
          >
            FAQs
          </motion.h2>

          {/* FAQ LIST */}
          <div className="flex flex-col">

            {/* TOP HORIZONTAL LINE */}
            <div className="h-[1px] bg-[#223614]/40 mb-6" />

            {faqs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="border-b border-[#223614]/40 py-6 "
              >
                {/* QUESTION */}
                <button
                  onClick={() =>
                    setActiveIndex(activeIndex === index ? null : index)
                  }
                  className="
                    w-full flex items-center gap-5 font-bold
                    text-left text-[26px] md:text-[28px]
                  "
                >
                  {/* PLUS / MINUS */}
                  <span className="text-[32px] font-light leading-none cursor-pointer">
                    {activeIndex === index ? "−" : "+"}
                  </span>

                  <span>{item.question}</span>
                </button>

                {/* ANSWER */}
                {activeIndex === index && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-4 text-[16px] md:text-[17px] max-w-[90%]"
                  >
                    {item.answer}
                  </motion.p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
