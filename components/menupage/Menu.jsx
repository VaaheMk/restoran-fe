import CategoryCard from "./CategoryCard";
import styles from "./menu.module.css";

export default function Menu({ heading, categories }) {
  return (
    <section className={styles.container}>
      <h1 className={styles.title}>{heading?.title}</h1>
      <div className={styles.grid}>
        {categories.map(cat => (
          <CategoryCard key={cat.id} category={cat} /> 
        ))}
      </div>
    </section>
  );
}