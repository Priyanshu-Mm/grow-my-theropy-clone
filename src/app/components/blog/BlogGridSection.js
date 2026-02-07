import BlogCard from "./BlogCard";

const blogs = [
  {
    id: 1,
    image: "/live-fulfilling.jpg",
    date: "MAR 11",
    title: "Blog Post One",
    slug: "/blog/post-one",
  },
  {
    id: 2,
    image: "/you-dont-have-to-do-this-alone.jpg",
    date: "APR 02",
    title: "Blog Post Two",
    slug: "/blog/post-two",
  },
  {
    id: 3,
    image: "/about-flower-small.jpg",
    date: "MAY 18",
    title: "Blog Post Three",
    slug: "/blog/post-three",
  },
  {
    id: 4,
    image: "/about-flower-big.jpg",
    date: "JUN 01",
    title: "Blog Post Four",
    slug: "/blog/post-four",
  },
];

export default function BlogGridSection() {
  return (
    <section className="relative z-10 max-w-6xl mx-auto px-4 pt-32 pb-20">
      {/* pt-32 = HERO SE GAP */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </section>
  );
}
