import React from "react";
import styles from "./EventCard.module.css";

export default function EventCard({ event, onClick }) {
  return (
    <div className={styles.card} onClick={() => onClick(event)}>
      <div className={styles.title}>{event.title}</div>
      <div className={styles.time}>
        {new Date(event.start).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </div>
    </div>
  );
}
