import { configureStore } from "@reduxjs/toolkit";
import weatherReducer from '../feature/weatherConditions/weatherConditionsSlice.js';
import githubReducer from '../feature/gitHubActivity/gitHubActivitySlice.js';
import newsReducer from '../feature/NewsFlow/newsFlowSlice.js';

export const store = configureStore({
  reducer: {
    weatherConditions: weatherReducer,
    github: githubReducer,
    news: newsReducer
  }
})
