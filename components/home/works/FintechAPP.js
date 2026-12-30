import styles from "./FintechAPP.module.css";

import WorkIntro from "./WorkIntro";

export default function FintechAPP({ work }) {
  // 理財 APP 案例：以覆蓋層搭配 CTA 呈現行動設計亮點
  return (
    <article>
      <div className={styles.container}>
        <div className={styles.overlay}>
          <WorkIntro work={work} variant="desktop" />
        </div>
      </div>
      <WorkIntro work={work} variant="mobile" />
    </article>
  );
}
