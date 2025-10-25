// controllers/eventController.js
const Event = require("../models/eventModel");

// ✅ GET all events
const getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ start: 1 });
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: "Error fetching events", error });
  }
};

// ✅ POST create event
const createEvent = async (req, res) => {
  try {
    const { title, start, end, description, allDay, color } = req.body;

    if (!title || !start || !end)
      return res.status(400).json({ message: "Missing required fields" });

    const newEvent = await Event.create({
      title,
      start,
      end,
      description,
      allDay,
      color,
    });
    res.status(201).json(newEvent);
  } catch (error) {
    res.status(400).json({ message: "Error creating event", error });
  }
};

// ✅ PUT update event
const updateEvent = async (req, res) => {
  try {
    const updated = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updated)
      return res.status(404).json({ message: "Event not found for update" });
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: "Error updating event", error });
  }
};

// ✅ DELETE event
const deleteEvent = async (req, res) => {
  try {
    const deleted = await Event.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(404).json({ message: "Event not found for delete" });
    res.status(200).json({ message: "Event deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Error deleting event", error });
  }
};

module.exports = {
  getEvents,
  createEvent,
  updateEvent,
  deleteEvent,
};
