import Link from "next/link";
import styles from './Header.module.css';

export default function Navbar({navbars}) {
  return (
    <nav className={styles.navbars}>
        {
            navbars.map(elem => (
                <Link href={elem.route} key={elem.id}>{elem.title}</Link>
            ))
        }
    </nav>
  )
}
