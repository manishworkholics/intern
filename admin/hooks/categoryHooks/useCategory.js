import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchCategories } from "../../src/redux/features/category/categorySlice";

export const useCategory = () => {
  const dispatch = useDispatch();

  const categories = useSelector((state) => state.category.data);
  const loading = useSelector((state) => state.category.loading);
  const error = useSelector((state) => state.category.error);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return {
    categories,
    loading,
    error,
  };
};
