import styles from "./SinglePostPage.module.css";

import SinglePost from "@/components/blog/Posts/SinglePost";
import BlogMobileNav from "@/components/blog/BlogMobileNav";
import BlogSideBar from "@/components/blog/BlogSideBar";
import RelatedPosts from "@/components/blog/Posts/RelatedPosts";
import posts from "@/lib/posts.json";
import { SITE_OPEN_GRAPH } from "@/lib/siteMetadata";

export function generateStaticParams() {
  return posts.map((post) => ({ singlePost: post.postSlug.slice(1) }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { singlePost } = await params;
  const post = posts.find((p) => p.postSlug === `/${singlePost}`);
  const { title, summary, postThumb } = post.postMeta;

  return {
    title,
    description: summary,
    openGraph: {
      ...SITE_OPEN_GRAPH,
      type: "article",
      images: [{ url: postThumb, width: 416, height: 234, alt: title }],
    },
  };
}

export default async function SinglePostPage({ params }) {
  const { singlePost } = await params;
  const post = posts.find((p) => p.postSlug === `/${singlePost}`);

  return (
    <>
      <BlogMobileNav />
      <section className={styles.container}>
        <article>
          <SinglePost post={post} />
        </article>
        <BlogSideBar />
      </section>
      <RelatedPosts />
    </>
  );
}
