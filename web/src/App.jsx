// Only this file will be changed overall and everytime as per requirement

import { Outlet } from "react-router-dom";
import Footer from "./components/common/footer";
import Header from "./components/common/header";
import { useEffect, useState } from "react";
import { useCategory } from "./hooks/useCategory";
import CategoryProvider from "./components/context/CategoryProvider";
import { Provider } from "react-redux";
import { store } from "./redux/store";

const App = () => {
  return (
    <div>
      <CategoryProvider>
        <Header />
        {/* <hr /> */}
        <Provider store={store}>
          <Outlet />
        </Provider>
        <hr />
        <Footer />
      </CategoryProvider>
    </div>
  );
};

export default App;
