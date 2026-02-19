import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import {
  getAllCategoryAPI,
  updateCategoryAPI,
  deleteCategoryAPI,
  addCategoryAPI,
} from "../../services/categoryAPIs/categoryAPIs";

// FETCH
export const fetchCategories = createAsyncThunk(
  "category/fetchCategories",
  async () => {
    const res = await getAllCategoryAPI();
    return res.data;
  }
);

// DELETE
export const deleteCategories = createAsyncThunk(
  "category/deleteCategories",
  async (id) => {
    await deleteCategoryAPI(id);
    return id;
  }
);

// UPDATE
export const updateCategories = createAsyncThunk(
  "category/updateCategories",
  async ({ id, updatedData }) => {
    const res = await updateCategoryAPI(id, updatedData);
    return res.data;
  }
);

// ADD
export const addCategories = createAsyncThunk(
  "category/addCategories",
  async (newCategory) => {
    const res = await addCategoryAPI(newCategory);
    return res.data;   // now contains success + data
  }
);



const categorySlice = createSlice({
  name: "category",
  initialState: {
    data: [],
    loading: false,
    error: null
  },
  reducers: {},

  extraReducers: (builder) => {
    builder

      // Fetch
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.loading = false;
      })

      // Delete
      .addCase(deleteCategories.fulfilled, (state, action) => {
        state.data = state.data.filter(
          (cat) => cat._id !== action.payload
        );
      })

      // Update
      .addCase(updateCategories.fulfilled, (state, action) => {
        const index = state.data.findIndex(
          (cat) => cat._id === action.payload._id
        );
        if (index !== -1) {
          state.data[index] = action.payload;
        }
      })

      .addCase(addCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // Add
      .addCase(addCategories.fulfilled, (state, action) => {
        state.data.push(action.payload);
      });


  },
});

export default categorySlice.reducer;
