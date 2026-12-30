import BlogHeading from "@/components/blog/BlogHeading";
import BlogMobileNav from "@/components/blog/BlogMobileNav";
import BlogPosts from "@/components/blog/BlogPost";
import { BLOG_CATEGORIES } from "@/lib/blogCategories";

export const metadata = {
  title: "部落格",
  description: "分享前端開發、UI/UX 與數位產品設計的最新觀點與技術文章。",
};

export default async function Blog({ searchParams }) {
  const { category } = await searchParams;
  // 網址帶入不存在的分類時，改顯示全部文章
  const activeCategory = BLOG_CATEGORIES.includes(category)
    ? category
    : "全部文章";

  return (
    <>
      <BlogHeading />
      <BlogMobileNav activeCategory={activeCategory} />
      <BlogPosts activeCategory={activeCategory} />
    </>
  );
}
