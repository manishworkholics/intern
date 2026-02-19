import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllNews } from "../redux/features/news/newsSlice";

export const useAllNews = () => {
  const dispatch = useDispatch();
  const news = useSelector((state) => state.news.data);
  const loading = useSelector((state) => state.news.loading);

  useEffect(() => {
    if (news.length === 0) {
      dispatch(fetchAllNews());
    }
  }, [dispatch]);

  return { news, loading };
};
