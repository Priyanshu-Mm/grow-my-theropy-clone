import Image from "next/image";
import FadeIn from "./FadeIn";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen pt-24 md:pt-28 flex items-center bg-white px-4 sm:px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-center">

        {/* LEFT IMAGE */}
        <FadeIn>
          <div className="flex justify-center md:justify-start">
            <div className="
              relative 
              w-[280px] 
              h-[480px] 
              sm:w-[320px] 
              sm:h-[560px] 
              md:w-[360px] 
              md:h-[620px] 
              overflow-hidden 
              rounded-t-full 
              bg-gray-100
            ">
              <Image
                src="/hero.jpg"
                alt="Calm therapy flowers"
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 768px) 300px, 360px"
              />
            </div>
          </div>
        </FadeIn>

        {/* RIGHT TEXT */}
        <FadeIn>
          <div className="text-center md:text-left md:pl-6 lg:pl-12">
            <h1 className="
              text-[40px] 
              sm:text-[48px] 
              md:text-[52px] 
              lg:text-[56px] 
              text-[#223614] 
              font-semibold 
              leading-tight
            ">
              Live your life <br className="hidden sm:block" />
              in full bloom
            </h1>

            <p className="
              mt-5 
              text-[#223614] 
              text-sm 
              sm:text-base 
              md:text-lg 
              max-w-md 
              mx-auto 
              md:mx-0
            ">
              Compassionate therapy for adults seeking balance and clarity.
            </p>

            <button
              className="
                mt-10 
                inline-flex 
                items-center 
                gap-2 
                px-7 
                py-3 
                text-[#223614] 
                border 
                border-[#223614] 
                text-xs 
                sm:text-sm 
                tracking-widest 
                hover:bg-[#223614] 
                hover:text-white 
                transition
              "
            >
              CONNECT WITH ME
              <span className="text-base">→</span>
            </button>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
