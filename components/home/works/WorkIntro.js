import styles from "./WorkIntro.module.css";

import CTABtn from "@/components/ui/CTABtn";

export default function WorkIntro({ work, variant }) {
  // 作品介紹：desktop 為疊在背景圖上的卡片，mobile 為圖片下方的文字區塊
  return (
    <div className={styles[variant]}>
      <div className={styles.content}>
        <h3>{work.title}</h3>
        <p>{work.description}</p>
        <ul>
          {work.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
      <CTABtn href="/portfolio" content="完整介紹" />
    </div>
  );
}
