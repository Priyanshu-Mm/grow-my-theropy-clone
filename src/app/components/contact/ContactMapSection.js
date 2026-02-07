"use client";

import { motion } from "framer-motion";

export default function ContactMapSection() {
  return (
    <section className="w-full bg-[#6F775E] py-28">
      <div className="max-w-[1245px] mx-auto px-2">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-white"
          >
            <h2 className="text-[44px] sm:text-[52px] lg:text-[60px] font-semibold mb-8">
              My Office
            </h2>

            <p className="text-[18px] leading-relaxed mb-6">
              123 Example Street <br />
              Minneapolis, MN
            </p>

            <p className="text-[18px] leading-relaxed">
              <span className="font-medium">Hours</span> <br />
              Monday – Friday <br />
              10am – 6pm
            </p>
          </motion.div>

          {/* RIGHT MAP */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="w-full h-[380px] sm:h-[450px] lg:h-[520px] rounded-xl overflow-hidden shadow-xl"
          >
            <iframe
              title="Office Location"
              src="https://maps.google.com/maps?q=Minneapolis%20MN&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
