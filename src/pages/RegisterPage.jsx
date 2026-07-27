import React from "react";
import { User, Mail, Lock, Eye, ArrowRight, Zap } from "lucide-react";
import { useNavigate } from "react-router";
import useAuth from "../hooks/useAuth";
import { toast } from "react-toastify";
const Register = () => {
  let navigate = useNavigate();
  let {
    handleSubmit,
    register,
    errors,
    reset,
    getRegisterData,
    emptyError,
    watch,
  } = useAuth();

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center p-4 sm:p-8 font-sans relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#D4FF00]/5 blur-[120px]" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-5">
          <div className="bg-[#D4FF00] p-2 rounded-xl">
            <Zap className="w-5 h-5 text-black fill-black" />
          </div>
          <span className="text-xl sm:text-2xl font-font1 font-bold tracking-tight">
            Sky<span className="text-[#D4FF00]">Mart</span>
          </span>
        </div>

        {/* Register Card */}
        <div className="p-6 sm:p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
          <div className="mb-7 sm:mb-10">
            <h2 className="text-xl sm:text-2xl font-bold mb-1">Create account</h2>
            <p className="text-gray-500 text-sm sm:text-[15px]">
              Join SkyMart and start shopping
            </p>
          </div>

          <form
            onSubmit={handleSubmit(getRegisterData, emptyError)}
            className="flex flex-col gap-4"
          >
            {/* Full Name */}
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                {...register("name", {
                  required: "name is required!",
                })}
                type="text"
                placeholder="Full name"
                className="w-full bg-[#1D1D1D] border border-[#343434] rounded-2xl py-2.5 pl-12 pr-4 outline-none focus:border-[#C8F400]/50 transition-colors placeholder:text-[#616161]"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                {...register("email", {
                  required: "email is required!",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please enter a valid email address",
                  },
                })}
                type="email"
                placeholder="Email address"
                className="w-full bg-[#1D1D1D] border border-[#343434] rounded-2xl py-2.5 pl-12 pr-4 outline-none focus:border-[#C8F400]/50 transition-colors placeholder:text-[#616161]"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                type="password"
                placeholder="Password (min 6 chars)"
                className="w-full bg-[#1D1D1D] border border-[#343434] rounded-2xl py-2.5 pl-12 pr-4 outline-none focus:border-[#C8F400]/50 transition-colors placeholder:text-[#616161]"
              />
              <Eye className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-300" />
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                {...register("confirmPassword", {
                  required: "Confirm password is required",
                  validate: (value) =>
                    value === watch("password") || "Passwords do not match",
                })}
                type="password"
                placeholder="Confirm password"
                className="w-full bg-[#1D1D1D] border border-[#343434] rounded-2xl py-2.5 pl-12 pr-4 outline-none focus:border-[#C8F400]/50 transition-colors placeholder:text-[#616161]"
              />
            </div>
            <button
              type="submit"
              className="w-full cursor-pointer bg-[#D4FF00] hover:bg-[#b8de00] text-black font-bold py-3 rounded-2xl flex items-center justify-center gap-2 transition-all group"
            >
              Create Account{" "}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <p className="text-center mt-8 text-gray-500 text-sm sm:text-base">
            Already have an account?{" "}
            <button
              onClick={() => {
                navigate("/");
              }}
              className="text-[#D4FF00] cursor-pointer font-semibold hover:underline"
            >
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;