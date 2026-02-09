import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchUserRepos = createAsyncThunk(
  'gitHubActivity/fetchUserRepos',
  async (username) => {
    const res = await axios.get(
      `http://localhost:5000/api/repos/${username}`
    );
    return res.data;
  }
);

export const fetchStarredRepos = createAsyncThunk(
  'gitHubActivity/fetchStarredRepos',
  async (username, { rejectWithValue }) => {
    try {
      const response = await gitHubApi.get(`/users/${username}/starred`, {
        params: {
          per_page: 10,
          sort: 'updated'
        }
      });
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

const initialState = {
  repos: [],
  starredRepos: [],
  loading: false,
  error: null,
  username: ''
};

const gitHubSlice = createSlice({
  name: 'github',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setUserName: (state, action) => {
      state.username = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserRepos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserRepos.fulfilled, (state, action) => {
        state.loading = false;
        state.repos = action.payload;
        state.error = null;
      })
      .addCase(fetchUserRepos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.repos = [];
      })

      .addCase(fetchStarredRepos.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchStarredRepos.fulfilled, (state, action) => {
        state.loading = false;
        state.starredRepos = action.payload;
      })
      .addCase(fetchStarredRepos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, setUserName } = gitHubSlice.actions;

export default gitHubSlice.reducer;
