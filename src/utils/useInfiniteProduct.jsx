import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "../api/axiosconfig";
import { loadlazyproduct } from "../Store/reducers/ProductSlice";

const useInfiniteProduct = () => {
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.productReducer);
  const [hasMore, setHasMore] = useState(true);

  const fetchProduct = async () => {
    const { data } = await axios.get(
      `/products?_limit=2&_start=${products.length || 0}`
    );

    try {
      const { data } = await axios.get(
        `/products?_limit=2&_start=${products.length || 0}`
      );

      if (!data || data.length === 0) {
        setHasMore(false);
      } else {
        dispatch(loadlazyproduct(data));
      }
    } catch (error) {
      console.log("fetching product error...", error);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  return { products, hasMore, fetchProduct };
};

export default useInfiniteProduct;
