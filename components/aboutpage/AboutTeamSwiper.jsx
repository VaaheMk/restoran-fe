'use client';

import Image from 'next/image';
import styles from './AboutTeamSwiper.module.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';

export default function AboutTeamSwiper({ team }) {
  if (!team || team.length === 0) return null;

  const shouldLoop = team.length > 4;
  const shouldAutoplay = team.length > 1;

  return (
    <section className={styles.team} aria-label="Our team">
      <div className={styles.headerRow}>
        <div>
          <p className={styles.overtitle}>Meet the people behind</p>
          <h2 className={styles.title}>Our Team</h2>
        </div>
        <p className={styles.subtitle}>
          Talented chefs, baristas and hosts working together to make every visit memorable.
        </p>
      </div>

      <Swiper
        modules={[Autoplay, Navigation]}
        spaceBetween={24}
        loop={shouldLoop}
        speed={650}
        autoplay={
          shouldAutoplay
            ? {
                delay: 3500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }
        navigation
        breakpoints={{
          320: { slidesPerView: 1, spaceBetween: 12 },
          640: { slidesPerView: 2, spaceBetween: 18 },
          1024: { slidesPerView: 3, spaceBetween: 22 },
          1280: { slidesPerView: 4, spaceBetween: 24 },
        }}
        className={styles.swiper}
      >
        {team.map((member) => (
          <SwiperSlide key={member.id} className={styles.slide}>
            <article className={styles.card}>
              <div className={styles.imageContainer}>
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className={`${styles.image} swiper-lazy`}
                  sizes="(min-width: 1280px) 260px, (min-width: 1024px) 240px, (min-width: 640px) 50vw, 90vw"
                  priority={false}
                />
                <div className="swiper-lazy-preloader"></div>
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.name}>{member.name}</h3>
                <p className={styles.role}>{member.profession}</p>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
