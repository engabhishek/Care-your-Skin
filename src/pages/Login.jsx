import { nanoid } from "nanoid";
import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { asyncLoginUser } from "../Store/actions/UserAction";
import { Camera } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const dispatch = useDispatch();

  const LoginHandler = async (user) => {
  const result = await dispatch(asyncLoginUser(user));
  if (result?.payload) {
    navigate("/");
  } else {
    alert("Invalid login credentials");
  }
};
  return (
    <div className="relative w-full h-screen overflow-hidden flex items-center justify-center font-sans">
      <div className="z-10 w-full max-w-md backdrop-blur-lg bg-white/5 border border-white/10 text-white shadow-xl p-10 rounded-2xl animate-zoomDrop">
        <h2 className="text-center text-3xl font-semibold mb-6 text-gray-100">
          Welcome Back
        </h2>

        <form onSubmit={handleSubmit(LoginHandler)} className="space-y-6">
          <div>
            <label className="text-sm block mb-1 text-gray-300">Email</label>
            <input
              {...register("email")}
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              required
            />
          </div>

          <div>
            <label className="text-sm block mb-1 text-gray-300">Password</label>
            <input
              {...register("password")}
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-medium py-2 rounded-md transition-all duration-300 shadow-lg"
          >
            Log In
          </button>
        </form>

        <p className="text-sm text-center text-gray-400 mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-cyan-400 text-lg hover:text-cyan-300 font-bold"
          >
            Register
          </Link>
        </p>
      </div>

      <style>{`
        @keyframes zoomDrop {
          0% {
            opacity: 0;
            transform: scale(1.2) translateY(-100px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
      
    </div>
  );
};

export default Login;
