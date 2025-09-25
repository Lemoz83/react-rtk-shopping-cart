import { useState } from "react";
import "./App.css";
import Header from "./Header";
import Product from "./Product";
import { useDispatch } from "react-redux";
import { clearItem } from "./redux/slice";
import { HashRouter, Route, Routes } from "react-router-dom";
import CartPage from "./CartPage";

function App() {
  const dispatch = useDispatch();
  return (
    <>
      <Header />
      <h1>Redux Tool Kit Tutorials</h1>
      <Routes>
        <Route path={"/"} element={<Product />} />
        <Route path={"/cart"} element={<CartPage />} />
      </Routes>
    </>
  );
}

export default App;

// 👉 Explanation:

// Provider makes the Redux store available to all components.
