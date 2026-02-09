import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const fetchWeatherData = createAsyncThunk(
  'weatherConditions/fetchWeatherData',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(`/weather/istanbul`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Bir hata oluştu.');
    }
  }
);

const weatherSlice = createSlice({
  name: 'weatherConditions',
  initialState: {
    data: null,
    loading: false,
    error: null
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeatherData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWeatherData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.error = null;
      })
      .addCase(fetchWeatherData.rejected, (state, action) => {
        state.loading = false,
          state.error = action.payload;
        state.data = null;
      });
  },
});

export const { clearError } = weatherSlice.actions;
export default weatherSlice.reducer;
