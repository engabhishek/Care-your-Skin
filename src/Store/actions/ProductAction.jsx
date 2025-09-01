import axios from "../../api/axiosconfig";
import { loadproduct } from "../reducers/ProductSlice";

export const asyncLoadProduct = () => async (dispatch, getState) => {
  try {
    const { data } = await axios.get("/products");
    dispatch(loadproduct(data));
  } catch (error) {
    console.log("error");
  }
};

export const asyncCreateProduct =
  (newProduct) => async (dispatch, getState) => {
    try {
      await axios.post("/products", newProduct);
      dispatch(asyncLoadProduct());
    } catch (error) {
      console.log(error);
    }
  };
export const asyncUpdateProduct =
  (id, newProduct) => async (dispatch, getState) => {
    try {
      await axios.patch("/products/" + id, newProduct);
      dispatch(asyncLoadProduct());
    } catch (error) {
      console.log(error);
    }
  };
export const asyncDeleteProduct = (id) => async (dispatch, getState) => {
  try {
    await axios.delete("/products/" + id);
    dispatch(asyncLoadProduct());
  } catch (error) {
    console.log(error);
  }
};
