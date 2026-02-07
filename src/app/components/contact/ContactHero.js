"use client";

import { motion } from "framer-motion";

export default function ContactHero() {
  return (
    <section className="w-full bg-[#EEF1ED] pt-32 pb-28 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* ================= LEFT CONTENT ================= */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-[#223614]"
          >
            {/* HEADING */}
            <h1 className="text-[52px] sm:text-[64px] lg:text-[72px] font-semibold leading-tight mb-6">
              Let’s Connect
            </h1>

            {/* PARAGRAPH */}
            <p className="max-w-md text-[16px] sm:text-[17px] leading-relaxed mb-14">
              Starting therapy is courageous. Get in touch for questions,
              or to book a free 15-minute consultation.
            </p>

            {/* IMAGES */}
            <div className="relative w-fit">

              {/* BIG IMAGE */}
              <motion.img
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                src="/about-flower-big.jpg"
                alt="Big flower"
                className="
                  w-[250px] sm:w-[340px] lg:w-[400px]
                  h-[340px] sm:h-[460px] lg:h-[520px]
                  object-cover
                  rounded-t-[220px]
                "
              />

              {/* SMALL IMAGE */}
              <motion.img
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                src="/about-flower-small.jpg"
                alt="Small flower"
                className="
                  absolute
                  -bottom-16
                  left-70
                  w-[160px] sm:w-[160px]
                  h-[160px] sm:h-[160px]
                  rounded-full
                  object-cover
                  border-8 border-[#EEF1ED]
                "
              />
            </div>
          </motion.div>

          {/* ================= RIGHT BOX ================= */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex justify-start lg:justify-end"
          >
            <div
              className="
                w-full max-w-md
                bg-[#223614]
                text-[#FBF6F1]
                px-12 py-17
               mt-60
                text-[14px]
                leading-relaxed
                
              "
            >
              <p>
                <strong>PLEASE NOTE:</strong> If you opt to use a form block on your
                contact page, ensure your form complies with privacy standards.
                Alternatively, you may link to your client portal or simply
                display your email address.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
