import { useState, useEffect } from "react";
import { CategoryContext } from "./CategoryContext";

const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);

  const getCategory = async () => {
    const res = await fetch("http://localhost:3000/api/v1/get-category");
    const data = await res.json();

    setCategories(data?.data);
  };

  useEffect(() => {
    getCategory();
  }, []);

  return (
    <CategoryContext.Provider value={{ categories }}>
      {children}
    </CategoryContext.Provider>
  );
};

export default CategoryProvider;
