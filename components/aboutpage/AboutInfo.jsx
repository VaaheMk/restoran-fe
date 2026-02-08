'use client';

import styles from './AboutInfo.module.css';

export default function AboutInfo({ data }) {
  return (
    <section className={styles.aboutInfo}>
     
      <div className={styles.leftPattern} />
      <div className={styles.rightPattern} />

      <div className={styles.content}>
        <h2>{data.title}</h2>
        <p>{data.text}</p>

      </div>
    </section>
  );
}
