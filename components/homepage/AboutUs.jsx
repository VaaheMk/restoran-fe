import styles from "./AboutUs.module.css";

export default function AboutUs({ data }) {
  return (
    <section className={styles.about}>
      <div className={styles.container}>
        <div className={styles.left}>
          <h2>{data.title}</h2>
          <h3>{data.subtitle}</h3>
          <p className={styles.desc}>{data.description}</p>

          <div className={styles.booking}>
            <form className={styles.bookingForm}>
              <h4 style={{ margin: "0" }}>{data.booking.title}</h4>
              <div className={styles.row}>
                <input type="text" placeholder={data.booking.fields.name} />
                <input type="email" placeholder={data.booking.fields.email} />
              </div>

              <div className={styles.row}>
                <input type="date"/>
                <select>
                  <option value="">{data.booking.fields.time}</option>
                  <option value="12:00">12:00</option>
                  <option value="13:00">13:00</option>
                  <option value="14:00">14:00</option>
                  <option value="18:00">18:00</option>
                  <option value="19:00">19:00</option>
                  <option value="20:00">20:00</option>
                </select>
              </div>

              <select>
                <option value="">{data.booking.fields.guests}</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4+</option>
              </select>

              <button type="submit">{data.booking.button}</button>
            </form>
          </div>
        </div>

        <div className={styles.right}>
          <img
            src={data.image?.startsWith("/") ? data.image : "/" + data.image}
            alt="About us"
          />
        </div>
      </div>
    </section>
  );
}
