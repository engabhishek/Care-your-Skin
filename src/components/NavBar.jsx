import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { asyncLogOutUser } from "../Store/actions/UserAction";

const NavBar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.userReducer.users);

  const logoutHandler = () => {
    dispatch(asyncLogOutUser());
    navigate("/");
  };

  return (
    <div className="flex justify-center">
      <nav className=" flex justify-center gap-28 my-8 text-gray-200 bg-[#1f1f1f] px-28 py-4 rounded-3xl">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        {user ? (
          <>
            {user.isAdmin ? (
              <NavLink to="/admin/create-product">Create Products</NavLink>
            ) : (
              ""
            )}
            <NavLink to="/profile">Setting</NavLink>
            <NavLink
              className="text-black bg-red-400 border-l-8 border-r-8 font-bold px-4 py-1 rounded-xl hover:scale-110"
              to="/cart"
            >
              Cart
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to="/login">Log In</NavLink>
          </>
        )}
      </nav>
    </div>
  );
};

export default NavBar;
