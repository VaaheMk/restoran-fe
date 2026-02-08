import styles from "./OurSpecials.module.css";

export default function OurSpecials({ heading, data }) {
  return (
    <section className={styles.specials}>
      <div className={styles.titleWrapper}>
        <span className={styles.titleLine} />
        <h2 className={styles.title}>{heading.title}</h2>
        <span className={styles.titleLine} />
      </div>

      <div className={styles.cards}>
        {data.map(item => (
          <div key={item.id} className={styles.card}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p className={styles.desc}>{item.description}</p>
            <span className={styles.price}>${item.price}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
