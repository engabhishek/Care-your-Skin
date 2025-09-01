// src/pages/Register.jsx
import { nanoid } from "nanoid";
import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { asyncRegisterUser } from "../Store/actions/UserAction";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const registerHandler = (newUser) => {
    newUser.id = nanoid();
    newUser.isAdmin = false;
    newUser.cart = [];
    newUser.order = {};
    dispatch(asyncRegisterUser(newUser));

    navigate("/Login");
  };

  return (
    <div className="relative w-full h-screen overflow-hidden flex items-center justify-center font-sans">
      <div className="z-10 w-full max-w-md backdrop-blur-lg bg-white/5 border border-white/10 text-white shadow-xl p-10 rounded-2xl animate-zoomDrop">
        <h2 className="text-3xl font-bold text-center text-gray-100 mb-6">
          Create Account
        </h2>
        <form onSubmit={handleSubmit(registerHandler)} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            {...register("name", { required: "Name is required" })}
            className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name.message}</p>
          )}

          <input
            type="email"
            placeholder="Email"
            {...register("email", { required: "Email is required" })}
            className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}

          <input
            type="password"
            placeholder="Create Password"
            {...register("password", {
              required: "Password is required",
            })}
            className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}

          <button
            type="submit"
            className="w-full py-2 bg-cyan-500 hover:bg-cyan-600 text-white font-medium  rounded-md transition-all duration-300 shadow-lg"
          >
            Register
          </button>
        </form>
        <p className="text-center text-sm mt-4 text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-cyan-400 text-lg hover:text-cyan-300 font-bold"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
