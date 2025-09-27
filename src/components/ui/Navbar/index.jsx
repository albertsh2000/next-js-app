import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.logo}>
        Logo
      </Link>
      <ul className={styles.menuList}>
        <li>
          <Link
            href="/csr"
            className={`${styles.hoverUnderlineAnimation} ${styles.center}`}
          >
            Client-Side Rendering
          </Link>
        </li>
        <li>
          <Link
            href="/ssr"
            className={`${styles.hoverUnderlineAnimation} ${styles.center}`}
          >
            Server-Side Rendering
          </Link>
        </li>
        <li>
          <Link
            href="/ssg"
            className={`${styles.hoverUnderlineAnimation} ${styles.center}`}
          >
            Static Site Generation
          </Link>
        </li>
        <li>
          <Link
            href="/isr"
            className={`${styles.hoverUnderlineAnimation} ${styles.center}`}
          >
            Incremental Static Regeneration
          </Link>
        </li>
      </ul>
    </nav>
  );
}
