"use client";

import { motion } from "framer-motion";

const socials = [
  { id: 1, img: "/about-flower-big.jpg", alt: "Instagram" },
  { id: 2, img: "/burnout.jpg", alt: "Facebook" },
  { id: 3, img: "/live-fulfilling.jpg", alt: "LinkedIn" },
  { id: 4, img: "/hero.jpg", alt: "Twitter" },
];

export default function ContactAfterMapSection() {
  return (
    <section className="w-full bg-[#FBF6F1] py-28">
      <div className="max-w-[1245px] mx-auto px-6">

        {/* HEADING */}
        <motion.h3
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-[#223614] text-[26px] sm:text-[30px] font-medium mb-14"
        >
          Find me on social.
        </motion.h3>

        {/* IMAGES GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {socials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                ease: "easeOut",
                delay: index * 0.15, // 👈 stagger like video
              }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="overflow-hidden cursor-pointer"
            >
              <img
                src={item.img}
                alt={item.alt}
                className="
                  w-full
                  h-[180px] sm:h-[220px] lg:h-[260px]
                  object-cover
                  transition-transform duration-500
                  hover:scale-105
                "
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
