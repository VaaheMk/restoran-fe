import Lang from "@/lib/lang";
import axios from "@/lib/api";
import styles from "./Footer.module.css";

export default async function Footer() {
  const lang = await Lang();

  const footerData = (await axios.get(`footer?lang=${lang}`)).data[0];

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.headingWrapper}>
          <span className={styles.headingLine} />
          <h2 className={styles.heading}>{footerData.heading}</h2>
          <span className={styles.headingLine} />
        </div>

        <div className={styles.info}>
          <div className={styles.item}>
            <img src={footerData.icons.location} alt="location" />
            <span>{footerData.address}</span>
          </div>

          <div className={styles.item}>
            <img src={footerData.icons.email} alt="email" />
            <span>{footerData.email}</span>
          </div>

          <div className={styles.item}>
            <img src={footerData.icons.phone} alt="phone" />
            <span>{footerData.phone}</span>
          </div>
        </div>

        <div className={styles.socials}>
          {footerData.socials.map((social) => (
            <a key={social.id} href={social.link} target="_blank">
              <img src={social.image} alt="social" />
            </a>
          ))}
        </div>

        <p className={styles.copyright}>
          {footerData.copyright}
        </p>
      </div>
    </footer>
  );
}
