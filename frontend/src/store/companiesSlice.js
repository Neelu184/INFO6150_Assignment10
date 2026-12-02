import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../services/api";

export const fetchCompanies = createAsyncThunk(
  "companies/fetchCompanies",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/company/getAll");
      return response.data.companies || [];
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.error ||
          err.message ||
          "We couldn't load the companies. Please try again."
      );
    }
  }
);

const companiesSlice = createSlice({
  name: "companies",
  initialState: { list: [], loading: true, error: "" },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCompanies.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(fetchCompanies.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchCompanies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default companiesSlice.reducer;