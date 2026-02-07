import BlogHero from "../components/blog/BlogHero";
import BlogGridSection from "../components/blog/BlogGridSection";
import BlogSubscribeSection from "../components/blog/BlogSubscribeSection";
import FindSection from "../components/FindSection";

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogGridSection/>
      <BlogSubscribeSection/>
      <FindSection/>
    </>
  );
}
