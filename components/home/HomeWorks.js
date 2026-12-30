import styles from "./HomeWorks.module.css";

import HeadingWithLine from "../ui/HeadingWithLine";
import { HOME_WORKS } from "@/lib/works";

import StarTravel from "./works/StarTravel";
import FintechAPP from "./works/FintechAPP";
import AestheticClinic from "./works/AestheticClinic";

const [starTravel, fintechApp, aestheticClinic] = HOME_WORKS;

export default function HomeWorks() {
  // 首頁作品區塊，串接三個代表性案例
  return (
    <section className={styles.container}>
      <HeadingWithLine headingContent="作品介紹" />
      <div>
        <StarTravel work={starTravel} />
        <FintechAPP work={fintechApp} />
        <AestheticClinic work={aestheticClinic} />
      </div>
    </section>
  );
}
