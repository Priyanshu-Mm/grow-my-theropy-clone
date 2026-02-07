"use client";

import { motion } from "framer-motion";

const cards = [
  {
    title: "Self-Esteem",
    desc: "Building a strong sense of self-worth is key to living a fulfilled life. Let’s work together to bolster your self-esteem.",
    img: "/self-esteemss.jpg",
    position: "object-top", // ❌ ISKO TOUCH NAHI KIYA
  },
  {
    title: "Relationships",
    desc: "Navigating relationships can be complex. I’m here to guide you through these challenges to build healthier connections.",
    img: "/relationship.jpg",
    position: "object-[50%_18%]",
  },
  {
    title: "Burnout",
    desc: "Feeling overwhelmed by work or life is more common than you think. Together, we’ll find ways to manage stress and restore balance.",
    img: "/burnout.jpg",
    position: "object-[50%_22%]",
  },
];

const SpecialtiesSection = () => {
  return (
    <section className="max-w-[1800px] mx-auto px-6 md:px-10 py-24 md:py-32 bg-[#FBF6F1]">
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-semibold mb-20 md:mb-28 text-center"
      >
        My Specialties
      </motion.h2>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
              delay: index * 0.15, // 👈 card stagger
            }}
            viewport={{ once: true }}
            className="relative bg-[#eef1ef] min-h-[620px] md:min-h-[650px] px-10 md:px-20 py-12 md:py-16 border border-black"
          >
            {/* Text */}
            <h3 className="text-lg md:text-xl font-semibold mb-6 text-left">
              {card.title}
            </h3>

            <p className="text-gray-600 leading-relaxed max-w-[92%] text-sm md:text-base">
              {card.desc}
            </p>

            {/* Image Animation */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                ease: "easeOut",
                delay: 0.25, // 👈 image comes after text
              }}
              viewport={{ once: true }}
              className="absolute bottom-12 left-1/2 -translate-x-1/2"
            >
              <div className="w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] md:w-[360px] md:h-[360px] rounded-full overflow-hidden">
                <img
                  src={card.img}
                  alt={card.title}
                  className={`w-full h-full object-cover ${card.position}`}
                />
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SpecialtiesSection;
