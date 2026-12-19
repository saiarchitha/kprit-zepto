
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({

  name: "cart",

  initialState: [],

  reducers: {

    // Add product to cart
    addToCart: (state, action) => {

      const product = action.payload;

      if (!product || product.id == null) {
        return;
      }

      const existingItem = state.find(
        (item) => item.id === product.id
      );

      if (existingItem) {

        existingItem.quantity += 1;

      } else {

        state.push({
          ...product,
          quantity: 1
        });

      }
    },

    // Increase product quantity
    incrementQuantity: (state, action) => {

      const item = state.find(
        (item) => item.id === action.payload
      );

      if (item) {
        item.quantity += 1;
      }

    },

    // Decrease product quantity
    decrementQuantity: (state, action) => {

      const item = state.find(
        (item) => item.id === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }

    },

    // Remove individual product
    removeFromCart: (state, action) => {

      return state.filter(
        (item) => item.id !== action.payload
      );

    },

    // Clear entire cart after placing order
    clearCart: () => {

      return [];

    }

  }

});

// Export Redux actions
export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart
} = cartSlice.actions;

// Export reducer
export default cartSlice.reducer;
