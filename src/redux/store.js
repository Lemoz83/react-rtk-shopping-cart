import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slice";
import productReducer from "./productSlice";

const store = configureStore({
  reducer: {
    cart: cartReducer, // ✅ add "cart" slice to the store
    products: productReducer,
  },
});

export default store;
//==========================================

// 👉 Explanation:

// The store holds all slices (here we only have cart).

// Now your whole app can use state.cart.value.
