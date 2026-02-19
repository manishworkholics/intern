import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getCategoryAPI } from "../../services/getCategoryApi";

export const fetchCategories = createAsyncThunk(
  "category/fetchCategories",
  async () => {
    return await getCategoryAPI();
  },
);

const categorySlice = createSlice({
  name: "category",
  initialState: {
    data: [],
    loading: false,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default categorySlice.reducer;
