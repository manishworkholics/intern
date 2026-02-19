import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
// import { categorySlice } from "../redux/feature/category/categorySlice";
import { fetchCategories } from "../redux/features/category/categorySlice";

export const useCategory = () => {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.category.data);
  const loading = useSelector((state) => state.category.loading);

  useEffect(() => {
    if (categories.length === 0) {
      dispatch(fetchCategories());
    }
  }, [dispatch]);

  return { categories, loading };
};
