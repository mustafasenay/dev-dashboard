import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchNewsData = createAsyncThunk(
  'newsFlow/fetchNewsData',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get("http://localhost:5000/api/news");
      return response.data.articles;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Bir hata oluştu.');
    }
  }
);

const newsSlice = createSlice({
  name: 'news',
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
      .addCase(fetchNewsData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNewsData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.error = null;
      })
      .addCase(fetchNewsData.rejected, (state, action) => {
        state.loading = false,
          state.error = action.payload;
        state.data = null;
      });
  },
});

export const { clearError } = newsSlice.actions;
export default newsSlice.reducer;
