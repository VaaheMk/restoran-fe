import Link from "next/link";
import styles from "./menu.module.css";

export default function CategoryCard({ category }) {
  return (
    <Link href={`/menu/${category.slug}`} className={styles.card}>
      <img src={category.image} alt={category.title} />
      <h3>{category.title}</h3>
    </Link>
  );
}
