import Link from "next/link";
import { BLOG_CATEGORIES, getCategoryUrl } from "@/lib/blogCategories";
import styles from "./BlogSideBar.module.css";

export default function BlogSideBar({ activeCategory }) {
  // 文章單頁不會傳入分類，只沿用「全部文章」的選取樣式
  const highlightedCategory = activeCategory ?? "全部文章";

  return (
    <aside className={styles.categories_container}>
      <nav className={styles.nav} aria-label="文章分類">
        <ul>
          {BLOG_CATEGORIES.map((category) => (
            <li
              key={category}
              className={highlightedCategory === category ? styles.active : ""}>
              <Link href={getCategoryUrl(category)} aria-current={activeCategory === category ? "page" : undefined}>
                {category}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
