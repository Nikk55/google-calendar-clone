import React, { useEffect, useState } from "react";
import styles from "./EventModal.module.css";
import { useDispatch } from "react-redux";
import {
  addEvent,
  editEvent as editEventAction,
  removeEvent,
} from "../store/slices/eventsSlice";

export default function EventModal({ onClose, date, editEvent }) {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  useEffect(() => {
    if (editEvent) {
      setTitle(editEvent.title);
      setDesc(editEvent.description || "");
      setStart(editEvent.start.slice(0, 16));
      setEnd(editEvent.end.slice(0, 16));
    } else {
      const iso = date.toISOString().slice(0, 16);
      setStart(iso);
      setEnd(iso);
    }
  }, [date, editEvent]);

  const handleSave = async () => {
    if (!title) return alert("Please enter title");

    const payload = {
      title,
      description: desc,
      start,
      end,
    };

    try {
      if (editEvent) {
        await dispatch(
          editEventAction({ id: editEvent._id, data: payload })
        ).unwrap();
        alert("Event updated successfully!");
      } else {
        await dispatch(addEvent(payload)).unwrap();
        alert("Event created successfully!");
      }
      onClose();
    } catch (err) {
      alert("Something went wrong");
    }
  };

  const handleDelete = async () => {
    if (!editEvent) return;
    if (window.confirm("Are you sure you want to delete this event?")) {
      try {
        await dispatch(removeEvent(editEvent._id)).unwrap();
        alert("Event deleted successfully!");
        onClose();
      } catch (err) {
        alert("Delete failed");
      }
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>{editEvent ? "Edit Event" : "Create Event"}</h2>

        <label>Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Event title"
        />

        <label>Description</label>
        <textarea
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Event details"
        />

        <label>Start</label>
        <input
          type="datetime-local"
          value={start}
          onChange={(e) => setStart(e.target.value)}
        />

        <label>End</label>
        <input
          type="datetime-local"
          value={end}
          onChange={(e) => setEnd(e.target.value)}
        />

        <div className={styles.buttons}>
          {editEvent && (
            <button onClick={handleDelete} className={styles.delete}>
              Delete
            </button>
          )}
          <button onClick={onClose} className={styles.cancel}>
            Cancel
          </button>
          <button onClick={handleSave} className={styles.save}>
            {editEvent ? "Update" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
