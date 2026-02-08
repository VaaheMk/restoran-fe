'use client';

import styles from './AboutDetail.module.css';

export default function AboutDetail({ data }) {
  return (
    <section className={styles.aboutDetail}>
      
      <div className={styles.topContent}>
        <h2 className={styles.title}>{data.subtitle}</h2>
        <p className={styles.description}>{data.description}</p>

      </div>

      <div
        className={styles.parallax}
        style={{
          backgroundImage: `url(${data.parallax.background_image})`
        }}
      >
        <div className={styles.overlay}>
          <h3>{data.parallax.overlay_title}</h3>
          <p>{data.parallax.overlay_text}</p>
        </div>
      </div>
    </section>
  );
}
