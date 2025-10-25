import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as api from "../../api/events";

export const fetchEvents = createAsyncThunk("events/fetchAll", async () => {
  const res = await api.getEvents();
  return res.data;
});

export const addEvent = createAsyncThunk("events/add", async (data) => {
  const res = await api.createEvent(data);
  return res.data;
});

export const editEvent = createAsyncThunk("events/edit", async ({ id, data }) => {
  const res = await api.updateEvent(id, data);
  return res.data;
});

export const removeEvent = createAsyncThunk("events/remove", async (id) => {
  await api.deleteEvent(id);
  return id;
});

const eventsSlice = createSlice({
  name: "events",
  initialState: { items: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(addEvent.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(editEvent.fulfilled, (state, action) => {
        const i = state.items.findIndex((e) => e._id === action.payload._id);
        if (i >= 0) state.items[i] = action.payload;
      })
      .addCase(removeEvent.fulfilled, (state, action) => {
        state.items = state.items.filter((e) => e._id !== action.payload);
      });
  },
});

export default eventsSlice.reducer;
