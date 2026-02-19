import { useDispatch, useSelector } from "react-redux";
import { updateCategories } from "../../src/redux/features/category/categorySlice";

export const useUpdateCategory = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.category);

  const updateCategoryHandler = async (id, updatedData) => {
    try {
      const resultAction = await dispatch(
        updateCategories({ id, updatedData })
      );

      if (updateCategories.fulfilled.match(resultAction)) {
        return { success: true };
      } else {
        return { success: false };
      }
    } catch (error) {
      console.error("Update Error:", error);
      return { success: false };
    }
  };

  return {
    updateCategoryHandler,
    loading,
  };
};
