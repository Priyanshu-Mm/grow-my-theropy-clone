"use client";

import { useEffect, useRef, useState } from "react";

export default function YouDontHaveToDoThisAlone() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.6 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#E5E0DA]"
    >
      {/* MAIN WRAPPER */}
      <div
        className="
          max-w-[1920px] mx-auto
          flex flex-col lg:flex-row
        "
        style={{ height: "745.6px" }}
      >
        {/* IMAGE — LEFT */}
        <div
          className={`
            w-full lg:w-1/2
            h-[320px] sm:h-[420px] lg:h-full
            transition-all duration-1000 ease-out
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-28"}
          `}
        >
          <img
            src="/you-dont-have-to-do-this-alone.jpg"
            alt="You don't have to do this alone"
            className="w-full h-full object-cover"
          />
        </div>

        {/* TEXT — RIGHT */}
        <div
          className={`
            w-full lg:w-1/2 h-full
            bg-[#e6ece9]
            flex flex-col justify-between
            px-6 sm:px-10 md:px-16 lg:px-20
            py-12 lg:py-16
            transition-all duration-700 ease-out
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}
          `}
        >
          {/* TEXT CONTENT */}
          <div>
            <h2 className="text-[36px] sm:text-[40px] lg:text-[45.8px] font-semibold text-[#223614] mb-6 leading-tight">
              You don’t have to do this alone.
            </h2>

            <p className="text-[#223614] text-[17px] sm:text-[18.9px] mb-6 max-w-[520px]">
              If you are facing any of these, there’s hope.
            </p>

            <ul className="space-y-3 text-[#223614] text-[15px] sm:text-[16px]">
              <li>• Persistent feelings of sadness or hopelessness</li>
              <li>• Trouble focusing or making decisions</li>
              <li>• Difficulty maintaining relationships</li>
              <li>• Feeling constantly exhausted or unmotivated</li>
              <li>• A pervasive sense of being overwhelmed</li>
            </ul>
          </div>

          {/* DIVIDER + CTA */}
          <div
            className={`
              transition-all duration-700 ease-out
              ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}
            `}
          >
            {/* HORIZONTAL LINE */}
            <div className="w-full h-[1px] bg-[#223614]/40 mb-6"></div>

            {/* CTA */}
            <button
              className="
                group w-full
                py-6
                text-[14px]
                tracking-widest
                text-[#223614]
                flex items-center justify-center gap-3
                cursor-pointer
                transition-all duration-500
                hover:bg-[#1b2b10] hover:text-white
              "
            >
              <span>WORK WITH ME</span>
              <span className="transition-transform duration-500 group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
