import Link from "next/link";
import Image from "next/image";

export default function BlogCard({ blog }) {
  return (
    <div className="group">
      {/* IMAGE WRAPPER */}
      <div className="relative w-full h-[420px] overflow-hidden  bg-gray-200">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
          priority={false}
        />
      </div>

      {/* TEXT CONTENT */}
      <div className="mt-6">
        <p className="text-xs tracking-widest text-gray-500 uppercase mb-2">
          {blog.date}
        </p>

        <h3 className="text-2xl font-medium mb-3">
          {blog.title}
        </h3>

        <Link
          href={blog.slug}
          className="text-sm underline underline-offset-4 hover:opacity-70 transition"
        >
          Read more
        </Link>
      </div>
    </div>
  );
}
