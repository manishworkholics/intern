import { useDispatch, useSelector } from "react-redux";
import { addCategories } from "../../src/redux/features/category/categorySlice";

export const useAddCategory = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.category);

  const addCategoryHandler = async (categoryData) => {
    try {
      const resultAction = await dispatch(addCategories(categoryData));

      if (addCategories.fulfilled.match(resultAction)) {
        return { success: true };
      } else {
        return { success: false };
      }
    } catch (error) {
      console.error("Add Category Error:", error);
      return { success: false };
    }
  };

  return {
    addCategoryHandler,
    loading,
  };
};
