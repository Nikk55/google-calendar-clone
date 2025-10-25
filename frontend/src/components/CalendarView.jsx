import React, { useState } from "react";
import styles from "./CalendarView.module.css";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  addDays,
  isSameMonth,
  parseISO,
  startOfDay,
  endOfDay,
  eachHourOfInterval,
  addWeeks,
  subWeeks,
} from "date-fns";
import { useSelector } from "react-redux";
import EventCard from "./EventCard";
import EventModal from "./EventModal";

export default function CalendarView() {
  const events = useSelector((s) => s.events.items);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);
  const [viewMode, setViewMode] = useState("month"); // month | week | day

  // ✅ Month view logic
  const renderMonthCells = () => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart, { weekStartsOn: 0 });
    const rows = [];
    let day = startDate;

    while (day <= monthEnd || rows.length < 6) {
      const days = [];
      for (let i = 0; i < 7; i++) {
        const dayEvents = events.filter(
          (e) =>
            format(parseISO(e.start), "yyyy-MM-dd") ===
            format(day, "yyyy-MM-dd")
        );
        days.push(
          <div
            key={day}
            className={`${styles.cell} ${
              !isSameMonth(day, monthStart) ? styles.inactive : ""
            }`}
            onDoubleClick={() => {
              setSelectedDate(day);
              setModalOpen(true);
            }}
          >
            <div className={styles.dateNum}>{format(day, "d")}</div>
            {dayEvents.slice(0, 3).map((ev) => (
              <EventCard
                key={ev._id}
                event={ev}
                onClick={(event) => {
                  setSelectedDate(day);
                  setEditingEvent(event);
                  setModalOpen(true);
                }}
              />
            ))}
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className={styles.row} key={day}>
          {days}
        </div>
      );
    }

    return <div className={styles.body}>{rows}</div>;
  };

  // ✅ Week view logic
  const renderWeekView = () => {
    const weekStart = startOfWeek(currentDate, { weekStartsOn: 0 });
    const days = Array.from({ length: 7 }).map((_, i) => addDays(weekStart, i));

    return (
      <div className={styles.weekGrid}>
        {days.map((day) => {
          const dayEvents = events.filter(
            (e) =>
              format(parseISO(e.start), "yyyy-MM-dd") ===
              format(day, "yyyy-MM-dd")
          );
          return (
            <div key={day} className={styles.weekCell}>
              <div className={styles.weekHeader}>
                {format(day, "EEE, MMM d")}
              </div>
              <div
                className={styles.weekEvents}
                onDoubleClick={() => {
                  setSelectedDate(day);
                  setModalOpen(true);
                }}
              >
                {dayEvents.length > 0 ? (
                  dayEvents.map((ev) => (
                    <EventCard
                      key={ev._id}
                      event={ev}
                      onClick={(event) => {
                        setSelectedDate(day);
                        setEditingEvent(event);
                        setModalOpen(true);
                      }}
                    />
                  ))
                ) : (
                  <div className={styles.noEvents}>No events</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // ✅ Day view logic
  const renderDayView = () => {
    const hours = eachHourOfInterval({
      start: startOfDay(currentDate),
      end: endOfDay(currentDate),
    });
    const dayEvents = events.filter(
      (e) =>
        format(parseISO(e.start), "yyyy-MM-dd") ===
        format(currentDate, "yyyy-MM-dd")
    );

    return (
      <div className={styles.dayView}>
        <div className={styles.dayTitle}>
          {format(currentDate, "EEEE, MMMM d, yyyy")}
        </div>
        <div className={styles.hoursList}>
          {hours.map((h, i) => {
            const hourLabel = format(h, "hh a");
            const eventsThisHour = dayEvents.filter(
              (ev) =>
                new Date(ev.start).getHours() === new Date(h).getHours()
            );
            return (
              <div key={i} className={styles.hourBlock}>
                <div className={styles.hourLabel}>{hourLabel}</div>
                <div className={styles.hourContent}>
                  {eventsThisHour.map((ev) => (
                    <EventCard
                      key={ev._id}
                      event={ev}
                      onClick={() => {
                        setSelectedDate(currentDate);
                        setEditingEvent(ev);
                        setModalOpen(true);
                      }}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // ✅ Toolbar (Month / Week / Day buttons)
  return (
    <div className={styles.calendar}>
      <div className={styles.header}>
        <div className={styles.monthTitle}>
          {format(currentDate, "MMMM yyyy")}
        </div>
        <div className={styles.buttons}>
          <button onClick={() => setCurrentDate(new Date())}>Today</button>
          {viewMode === "month" ? (
            <>
              <button onClick={() => setCurrentDate(subMonths(currentDate, 1))}>
                Prev
              </button>
              <button onClick={() => setCurrentDate(addMonths(currentDate, 1))}>
                Next
              </button>
            </>
          ) : viewMode === "week" ? (
            <>
              <button onClick={() => setCurrentDate(subWeeks(currentDate, 1))}>
                Prev
              </button>
              <button onClick={() => setCurrentDate(addWeeks(currentDate, 1))}>
                Next
              </button>
            </>
          ) : null}
          <button
            className={styles.createBtn}
            onClick={() => {
              setSelectedDate(new Date());
              setEditingEvent(null);
              setModalOpen(true);
            }}
          >
            + Create Event
          </button>
        </div>
      </div>

      {/* View toggle buttons */}
      <div className={styles.viewSwitcher}>
        {["month", "week", "day"].map((mode) => (
          <button
            key={mode}
            onClick={() => setViewMode(mode)}
            className={viewMode === mode ? styles.activeView : ""}
          >
            {mode.charAt(0).toUpperCase() + mode.slice(1)}
          </button>
        ))}
      </div>

      {/* Render proper view */}
      {viewMode === "month"
        ? renderMonthCells()
        : viewMode === "week"
        ? renderWeekView()
        : renderDayView()}

      {modalOpen && (
        <EventModal
          date={selectedDate}
          editEvent={editingEvent}
          onClose={() => {
            setModalOpen(false);
            setEditingEvent(null);
          }}
        />
      )}
    </div>
  );
}
