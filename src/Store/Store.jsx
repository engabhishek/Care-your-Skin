import { configureStore } from "@reduxjs/toolkit";
import UserSlice from "../Store/reducers/UserSlice";
import ProductSlice from "../Store/reducers/ProductSlice";
import CartSlice from "../Store/reducers/CartSlice";

export const store = configureStore({
  reducer: {
    userReducer: UserSlice,
    productReducer: ProductSlice,
    cartReducer: CartSlice,
  },
});
