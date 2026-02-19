import { configureStore } from "@reduxjs/toolkit";
import categoryReducer from "./features/category/categorySlice";
import allNewsReducer from "./features/news/newsSlice";

export const store = configureStore({
  reducer: {
    category: categoryReducer,
    news: allNewsReducer,
  },
});
