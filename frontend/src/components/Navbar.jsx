import React from "react";
import styles from "./Navbar.module.css";
import { FaCalendarAlt } from "react-icons/fa";

export default function Navbar() {
  return (
    <div className={styles.navbar}>
      <div className={styles.logoSection}>
        <FaCalendarAlt className={styles.logoIcon} />
        <h1 className={styles.title}>Google Calendar Clone</h1>
      </div>
      <span className={styles.author}>Made by Nikhil Varshney</span>
    </div>
  );
}
