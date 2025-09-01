import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { asyncDeleteUser, asyncLogOutUser } from "../Store/actions/UserAction";
import { Link, useNavigate } from "react-router-dom";

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.userReducer.users);
  const initial = user.email?.charAt(0).toUpperCase();

  const logoutHandeler = () => {
    dispatch(asyncLogOutUser());
    navigate("/");
  };

  const Deletehandeler = () => {
    dispatch(asyncDeleteUser(user.id));
    navigate("/login");
  };
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="flex flex-col justify-center items-center gap-12 bg-slate-800 p-12 mt-24 rounded-2xl ">
        <h1 className="bg-blue-400 w-16 h-16 flex justify-center items-center rounded-full text-8xl">
          {initial}
        </h1>
        <h1 className="text-xl font-bold ">{user.name}</h1>
      </div>
      <div className="flex gap-10 p-10">
        <button
          onClick={logoutHandeler}
          className="bg-red-300 text-black font-bold px-2 py-1 rounded"
        >
          Log Out...
        </button>
        <Link
          to={"/order"}
          className="bg-red-300 text-black font-bold px-2 py-1 rounded"
        >
          Orders
        </Link>
        <button
          onClick={Deletehandeler}
          className="bg-red-300 text-black font-bold px-2 py-1 rounded"
        >
          Delete user
        </button>
      </div>
    </div>
  );
};

export default Profile;
