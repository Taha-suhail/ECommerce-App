import { createSlice } from "@reduxjs/toolkit";
interface cartItem {
  id: number | string;
  qty: number;
  sum: number;
}

interface cartState {
  items: cartItem[];
}
const initialState: cartState = {
  items: [], // array of objects [{},{},{}]
};
const CartSlice = createSlice({
  name: "cart",
  initialState: initialState,
  reducers: {
    addToCartItem: (state, action) => {
      const existingItem = state.items.find(
        (item) => item.id == action.payload.id
      );
      if (existingItem) {
        existingItem.qty += 1;
        existingItem.sum += action.payload.price;
      } else {
        state.items.push({
          ...action.payload, // {} its an object that has all the property of single item
          qty: 1,
          sum: action.payload.price,
        });
      }
    },
    removeItemFromCart: (state, action) => {
      const existingItem = state.items.find(
        (item) => item.id == action.payload.id
      );
      if (existingItem && existingItem.qty != 1) {
        existingItem.qty -= 1;
        existingItem.sum -= action.payload.price;
      } else {
        state.items = state.items.filter(
          (item) => item.id != action.payload.id
        );
      }
    },
    removeProductFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id != action.payload.id);
    },
    emptyCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  addToCartItem,
  removeItemFromCart,
  removeProductFromCart,
  emptyCart,
} = CartSlice.actions;
export default CartSlice.reducer;
