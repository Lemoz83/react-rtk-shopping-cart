import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: localStorage.getItem("cart")
    ? JSON.parse(localStorage.getItem("cart"))
    : [], // ✅ starting value of the cart
};

const addToCarts = createSlice({
  name: "cart", // ✅ name of slice (used internally in Redux)
  initialState, // ✅ the default state
  reducers: {
    // ✅ "functions" that can change state
    addItem: (state, action) => {
      //console.log(action.payload);
      state.items.push(action.payload);
      localStorage.setItem("cart", JSON.stringify(state.items));
    },
    removeItem: (state, action) => {
      //   state.value > 0 ? (state.value -= 1) : null; // ✅ Immer lets us "mutate" state safely
      const cartData = state.items.filter(
        (item) => item.id !== action.payload.id
      );
      state.items = cartData;
      localStorage.setItem("cart", JSON.stringify(cartData));
    },
    clearItem: (state) => {
      state.items = []; // ✅ Immer lets us "mutate" state safely
    },
  },
});

// ✅ Export actions (functions we  can call in components)
export const { addItem, removeItem, clearItem } = addToCarts.actions;

// ✅ Export reducer (used in store.js)
export default addToCarts.reducer;

//==============================================================
// 👉 Explanation:

// createSlice automatically creates action creators and a reducer.

// state.value += 1; looks like mutation, but RTK uses Immer behind the scenes to keep state immutable.

// You now have an action called addItem that will increase the cart count.
