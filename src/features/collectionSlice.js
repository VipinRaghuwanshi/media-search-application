import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const initialState = {
  items: JSON.parse(localStorage.getItem("collection")) || []
};

const collectionSlice = createSlice({
  name: "collection",
  initialState,
  reducers: {
    addCollection: (state, action) => {
      const alreadyExists = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (!alreadyExists) {
        state.items.push(action.payload);
        localStorage.setItem("collection", JSON.stringify(state.items));

        toast.success("Added to collection!");
      } else {
        toast.warning("Item already exists!");
      }
    },

    removeCollection: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );

      localStorage.setItem("collection", JSON.stringify(state.items));

      toast.error("Removed from collection!");
    },

    clearCollection: (state) => {
      state.items = [];
      localStorage.removeItem("collection");
    },

    addedToast: () => {
      toast("Collection cleared!");
    }
  }
});

export const { addCollection, removeCollection, clearCollection, addedToast } =
  collectionSlice.actions;

export default collectionSlice.reducer;