'use client';

import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import styles from './Contact.module.css';

export default function Contact({ data }) {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  if (!data) return null;

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        'service_09ae59c',       // ձեր EmailJS service ID
        'template_alhs4xl',      // ձեր EmailJS template ID
        form.current,
        'AtxO7JZdlKRrXMlkY'      // ձեր EmailJS public key
      )
      .then(() => {
        setStatus('success');
        form.current.reset();
      })
      .catch(() => {
        setStatus('error');
      })
      .finally(() => setLoading(false));
  };

  return (
    <section className={styles.contact}>
      <div className={styles.wrapper}>
        <div className={styles.info}>
          <h3 className={styles.infoTitle}>{data.info_title}</h3>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Address</span>
              <p className={styles.infoText}>{data.address}</p>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Phone</span>
              <p className={styles.infoText}>{data.phone}</p>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Email</span>
              <p className={styles.infoText}>{data.email}</p>
            </div>
          </div>
        </div>

        <div className={styles.formWrapper}>
          <h2 className={styles.header}>{data.title}</h2>
          {data.subtitle && <p className={styles.subtitle}>{data.subtitle}</p>}

          <form ref={form} onSubmit={sendEmail} className={styles.form}>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="from_name">{data.form_input_placeholder_name}</label>
                <input
                  id="from_name"
                  name="from_name"
                  placeholder={data.form_input_placeholder_name}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="user_email">{data.form_input_placeholder_email}</label>
                <input
                  id="user_email"
                  name="user_email"
                  type="email"
                  placeholder={data.form_input_placeholder_email}
                  required
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message">{data.form_input_placeholder_message}</label>
              <textarea
                id="message"
                name="message"
                placeholder={data.form_input_placeholder_message}
                required
              />
            </div>

            <button type="submit" disabled={loading}>
              {data.btn_text}
            </button>

            {status === 'success' && (
              <p className={styles.success}>{data.form_send_successfully}</p>
            )}
            {status === 'error' && (
              <p className={styles.error}>{data.form_send_error}</p>
            )}
          </form>
        </div>
      </div>

      <div className={styles.map}>
        <iframe
          src={data.map?.iframe}
          loading="lazy"
          style={{ width: '100%', height: '450px', border: 0 }}
        ></iframe>
      </div>
    </section>
  );
}
