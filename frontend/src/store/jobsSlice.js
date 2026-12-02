import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../services/api";
import jobsReducer from "./jobsSlice";

export const createJob = createAsyncThunk(
  "jobs/createJob",
  async (jobData, { rejectWithValue }) => {
    try {
      const response = await api.post("/create/job", jobData);
      return response.data.job;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.error || "Unable to create job."
      );
    }
  }
);

const jobsSlice = createSlice({
  name: "jobs",
  initialState: {
    list: [],
    loading: false,
    creating: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createJob.pending, (state) => {
        state.creating = true;
      })
      .addCase(createJob.fulfilled, (state, action) => {
        state.creating = false;
        state.list.unshift(action.payload);
      })
      .addCase(createJob.rejected, (state) => {
        state.creating = false;
      });
  },
});

export default jobsSlice.reducer;