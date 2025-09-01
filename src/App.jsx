import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import NavBar from "./components/NavBar";
import MainRouts from "./routes/MainRouts";
import { asyncCurrentUser } from "./Store/actions/UserAction";
import { asyncLoadProduct } from "./Store/actions/ProductAction";

const App = () => {
  const dispatch = useDispatch();

  const { users } = useSelector((state) => state.userReducer);
  const { products } = useSelector((state) => state.productReducer);

  useEffect(() => {
    !users && dispatch(asyncCurrentUser());
  }, [users]);

  // useEffect(() => {
  //   if (!products || products.length === 0) {
  //     dispatch(asyncLoadProduct());
  //   }
  // }, [products]);

  return (
    <div className="w-full min-h-screen overflow-y-auto bg-[#0f0f0f] text-white">
      <NavBar />
      <MainRouts />
    </div>
  );
};

export default App;
