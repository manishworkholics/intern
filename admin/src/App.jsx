import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./redux/store";

import AdminLayout from "./layouts/AdminLayout";
import Home from "./pages/Home";
import AddNews from "./pages/AddNews";


import { ManageCategory } from "./pages/ManageCategory";
import AddCategory from "./pages/AddCategory";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>

          {/* Admin Layout Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Home />} />
            <Route path="add-news" element={<AddNews />} />
            <Route path="add-category" element={<AddCategory/>} />
           
            <Route path="manage-category" element={<ManageCategory/>} />
          </Route>

        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
