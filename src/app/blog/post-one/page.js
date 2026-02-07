import Link from "next/link";
import FindSection from "../../components/FindSection";

export default function BlogPostOne() {
  return (
    <>
      <section className="max-w-3xl mx-auto px-4 py-30 relative">
        
        {/* DATE */}
        <div className="text-center mb-10 tracking-wide">
          MAR 11
        </div>

        {/* TITLE */}
        <h1 className="text-7xl text-center font-bold mb-10">
          Blog Post One
        </h1>

        {/* CONTENT */}
        <p className="text-lg leading-relaxed text-gray-700 whitespace-pre-line">
{`It all begins with an idea. Maybe you want to launch a business. Maybe you want to turn a hobby into something more. Or maybe you have a creative project to share with the world. Whatever it is, the way you tell your story online can make all the difference.

Don’t worry about sounding professional. Sound like you. There are over 1.5 billion websites out there, but your story is what’s going to separate this one from the rest. If you read the words back and don’t hear your own voice in your head, that’s a good sign you still have more work to do.

Be clear, be confident and don’t overthink it. The beauty of your story is that it’s going to continue to evolve and your site can evolve with it. Your goal should be to make it feel right for right now. Later will take care of itself. It always does.`}
        </p>

        {/* NEXT BLOG BUTTON (BOTTOM RIGHT) */}
        <div className="mt-24 flex justify-end">
          <Link
            href="/blog/post-two"
            className="flex items-center gap-3 text-xl font-medium hover:opacity-70 transition"
          >
            <span>Blog Post Two</span>
            <span className="text-2xl">→</span>
          </Link>
        </div>
      </section>

      {/* EXISTING COMPONENT */}
      <FindSection />
    </>
  );
}
