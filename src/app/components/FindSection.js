"use client";

import { motion } from "framer-motion";

export default function FindSection() {
  return (
    <section
      id="find"
      className="w-full bg-[#FBF6F1] py-24 text-[#223614]"
    >
      <div className="max-w-[1245px] mx-auto px-6">

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-60">

          {/* LEFT : BRAND / ADDRESS */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-semibold mb-6">
              Lilac Template
            </h3>

            <p className="leading-relaxed text-[16px]">
              123 Example Road <br />
              Minneapolis, MN
            </p>

            <p className="mt-4 text-[16px]">
              email@example.com <br />
              (555) 555-5555
            </p>
          </motion.div>

          {/* MIDDLE : HOURS */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold mb-6">
              Hours
            </h3>

            <p className="text-[16px]">
              Monday – Friday <br />
              10am – 6pm
            </p>
          </motion.div>

          {/* RIGHT : FIND */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold mb-6">
              Find
            </h3>

            <ul className="flex flex-col gap-4 text-[16px]">
              <li>
                <a
                  href="#home"
                  className="hover:opacity-70 transition underline underline-offset-4"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="hover:opacity-70 transition underline underline-offset-4"
                >
                  Contact
                </a>
              </li>

              <li>
                <a
                  href="#blog"
                  className="hover:opacity-70 transition underline underline-offset-4"
                >
                  Blog
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
