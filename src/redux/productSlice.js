import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProduct = createAsyncThunk("products", async () => {
  const response = await fetch("https://dummyjson.com/products");
  const data = await response.json();
  return data.products;
});

const initialState = {
  items: [],
  status: undefined,
  error: null,
};

const productSlice = createSlice({
  name: "productSlice",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchProduct.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProduct.fulfilled, (state, actions) => {
        state.status = "Succeeded";
        state.items = actions.payload;
      })
      .addCase(fetchProduct.rejected, (state, actions) => {
        state.status = "failed";
        state.error = actions.error.message;
        alert(state.error);
      });
  },
});

export default productSlice.reducer;
