import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "../features/api/apiSlice"; // ✅ to‘g‘rilandi

const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer, // ✅ nomi o‘zgardi
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
  devTools: true,
});

export default store;
