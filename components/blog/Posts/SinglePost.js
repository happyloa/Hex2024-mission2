import { Fragment } from "react";
import Image from "next/image";

import visionPro from "@/public/image/blog/article-image/vision-pro.webp";
import oculusRift from "@/public/image/blog/article-image/oculus-rift.webp";
import htcVive from "@/public/image/blog/article-image/htc-vive.webp";
import playstationVr from "@/public/image/blog/article-image/playstation-vr.webp";

import styles from "./SinglePost.module.css";

const articleImages = {
  "/image/blog/article-image/vision-pro.webp": visionPro,
  "/image/blog/article-image/oculus-rift.webp": oculusRift,
  "/image/blog/article-image/htc-vive.webp": htcVive,
  "/image/blog/article-image/playstation-vr.webp": playstationVr,
};

export default function SinglePost({ post }) {
  // 單篇文章內容
  return (
    <>
      <section className={styles.meta_wrapper}>
        <div className={styles.breadcrumb}>
          <span>{post.postMeta.categories.join(", ")}</span>
          <time dateTime={post.postMeta.date.replaceAll("/", "-")}>{post.postMeta.date + " 發佈"}</time>
        </div>
        <hgroup>
          <h1>{post.postMeta.title}</h1>
          <p>- 探索虛擬實境技術的現狀與前景 -</p>
        </hgroup>
      </section>
      <section className={styles.content_wrapper}>
        <p>{post.postMeta.summary}</p>
        {/* 使用 map 方法來遍歷 postContent 裡的每個元素 */}
        {post.postContent.map((content, idx) => (
          <Fragment key={idx}>
            <div>
              <h2>{content.title}</h2>
              <p>{content.content}</p>
            </div>
            {/* 在第二個內容後插入所有圖片 */}
            {idx === 1 && post.postImages && (
              <div className={styles.images_wrapper}>
                {post.postImages.map((image, imgIdx) => (
                  <figure key={imgIdx}>
                    <Image src={articleImages[image.url]} alt={image.caption} sizes="(max-width: 768px) calc(100vw - 48px), 417px" />
                    <figcaption>{image.caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </Fragment>
        ))}
        <span className={styles.author}>Noel 主筆</span>
      </section>
    </>
  );
}
