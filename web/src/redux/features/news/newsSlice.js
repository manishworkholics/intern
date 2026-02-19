import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAllNewsAPI } from "../../services/getAllNewsApi";
import { data } from "react-router-dom";

export const fetchAllNews = createAsyncThunk("news/getAllNews", async () => {
  return await getAllNewsAPI();
});

const allNewsSlice = createSlice({
  name: "allNews",
  initialState: {
    data: [],
    loading: false,
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchAllNews.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAllNews.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchAllNews.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default allNewsSlice.reducer;
