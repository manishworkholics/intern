import MainHeader from "./mainHeader";
import Navbar from "./navbar";
import TopHeader from "./topHeader";
import { useContext } from "react";
import { CategoryContext } from "../context/CategoryContext";

const Header = () => {
  const { categories } = useContext(CategoryContext);
  return (
    <>
      <TopHeader />

      <MainHeader />
      <hr />
      <Navbar categories={categories} />
    </>
  );
};

export default Header;
