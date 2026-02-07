"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function BlogSubscribeSection() {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSuccess(true);
    setEmail("");
  };

  return (
    <section className="w-full bg-[#7A8458] py-36 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto border border-white/70 px-6 sm:px-16 py-24 text-white"
      >
        {/* HEADING */}
        <h2 className="text-3xl sm:text-4xl font-semibold text-center mb-4">
          Subscribe
        </h2>

        {/* SUB TEXT */}
        <p className="text-center text-sm sm:text-base mb-14">
          Sign up with your email address to receive news and updates.
        </p>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row justify-center items-center gap-6"
        >
          {/* EMAIL INPUT */}
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full sm:w-[380px] bg-white text-black px-5 py-4 outline-none"
            required
          />

          {/* BUTTON */}
          <button
            type="submit"
            className="border border-white px-10 py-4 text-sm uppercase tracking-widest hover:bg-white hover:text-[#7A8458] transition"
          >
            Sign Up
          </button>
        </form>

        {/* PRIVACY TEXT */}
        <p className="text-center text-xs mt-8 opacity-80">
          We respect your privacy.
        </p>

        {/* SUCCESS */}
        {success && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-6 text-sm"
          >
            Thanks for subscribing 🤍
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}
