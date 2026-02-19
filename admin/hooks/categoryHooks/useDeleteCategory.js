import { useDispatch, useSelector } from "react-redux";
import { deleteCategories } from "../../src/redux/features/category/categorySlice";

export const useDeleteCategory = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.category);

  const removeCategory = async (id) => {
    try {
      const resultAction = await dispatch(deleteCategories(id));

      if (deleteCategories.fulfilled.match(resultAction)) {
        return { success: true };
      } else {
        return { success: false };
      }
    } catch (error) {
      console.error("Delete Error:", error);
      return { success: false };
    }
  };

  return {
    removeCategory,
    loading,
  };
};
