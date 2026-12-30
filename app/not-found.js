export const metadata = {
  title: "找不到頁面",
};

import styles from "./not-found.module.css";

import CTABtn from "@/components/ui/CTABtn";
import HeadingWithLine from "@/components/ui/HeadingWithLine";

export default function NotFound() {
  return (
    <section className={styles.container}>
      <HeadingWithLine headingContent="找不到頁面" isH1 />
      <p>這個網址沒有內容，可能是連結打錯或頁面已經移除。</p>
      <CTABtn href="/" content="回到首頁" />
    </section>
  );
}
