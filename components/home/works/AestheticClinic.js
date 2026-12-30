import styles from "./AestheticClinic.module.css";
import Image from "next/image";

import WorkIntro from "./WorkIntro";

export default function AestheticClinic({ work }) {
  // 醫美診所案例：包含桌機與手機版的 CTA 區塊
  return (
    <article>
      <div className={styles.container}>
        <div className={styles.work_img}>
          <Image src="/image/home/homepage-work3.webp" alt={work.title} width={721} height={512} sizes="(max-width: 1024px) 295px, (max-width: 1440px) 50vw, 721px" />
        </div>
        <WorkIntro work={work} variant="desktop" />
        <div className={styles.overlay}></div>
      </div>
      <WorkIntro work={work} variant="mobile" />
    </article>
  );
}
