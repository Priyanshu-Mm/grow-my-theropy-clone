"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function BlogHero() {
  return (
    <section className="w-full bg-[#FBF6F1] pt-32 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative w-full h-[520px] sm:h-[480px] lg:h-[720px]"
        >
          <Image
            src="/blog-hero2.jpg"   // 👈 image name tum baad me change kar lena
            alt="Blog hero"
            fill
            className="object-cover rounded-t-full h-[830px]"
            priority
          />
        </motion.div>

        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex flex-col"
        >
          <h1 className="text-[44px] sm:text-[56px] lg:text-[72px] font-semibold leading-tight mb-6 text-[#223614]">
            The Lilac Blog
          </h1>

          <p className="max-w-md text-[16px] sm:text-[17px] leading-relaxed text-[#223614]">
            My tiny corner of the internet where I talk about all things
            healing, heart, and wholeness.
            <br />
            <span className="block mt-3 font-bold">
              Glad you’re here.
            </span>
          </p>
        </motion.div>

      </div>
    </section>
  );
}
