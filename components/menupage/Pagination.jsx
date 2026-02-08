import Link from "next/link";
import styles from "./menu.module.css";

export default function Pagination({ page, totalPages, slug }) {
  return (
    <div className={styles.pagination}>
      {Array.from({ length: totalPages }).map((_, i) => (
        <Link
          key={i}
          href={`/menu/${slug}?page=${i + 1}`}
          className={page === i + 1 ? styles.active : ""}
        >
          {i + 1}
        </Link>
      ))}
    </div>
  );
}
