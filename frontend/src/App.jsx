import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import CalendarView from "./components/CalendarView";
import { useDispatch } from "react-redux";
import { fetchEvents } from "./store/slices/eventsSlice";

export default function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchEvents());
  }, [dispatch]);

  return (
    <>
      <Navbar />
      <div style={{ padding: "20px 40px" }}>
        <CalendarView />
      </div>
    </>
  );
}
