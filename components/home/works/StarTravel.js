import styles from "./StarTravel.module.css";
import Image from "next/image";

import WorkIntro from "./WorkIntro";

export default function StarTravel({ work }) {
  // 星際旅行案例：展示主視覺並導向作品集
  return (
    <article>
      <div className={styles.container}>
        <div className={styles.work_img}>
          <Image src="/image/home/homepage-work1.webp" alt={work.title} width={714} height={720} sizes="(max-width: 1024px) 295px, (max-width: 1440px) 50vw, 714px" />
        </div>
        <WorkIntro work={work} variant="desktop" />
        <div className={styles.overlay}></div>
      </div>
      <WorkIntro work={work} variant="mobile" />
    </article>
  );
}
