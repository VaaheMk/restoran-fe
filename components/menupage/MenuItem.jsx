import styles from "./menu.module.css";

export default function MenuItem({ heading, items }) {
  return (
    <section className={styles.container}>
      <h1 className={styles.title}>{heading?.title}</h1>
      <div className={styles.grid}> 
        {items.map(item => (
          <div key={item.id} className={styles.itemCard}>
            <img src={item.image} alt={item.name} />
            <h4>{item.name}</h4>
            <p>{item.description}</p>
            <span>${item.price}</span>
          </div>
        ))}
      </div>
    </section>
  );
}