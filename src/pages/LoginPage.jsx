import React from "react";
import { Mail, Lock, Eye, ArrowRight, Zap } from "lucide-react";
import { useNavigate } from "react-router";
import useAuth from "../hooks/useAuth";
import { toast } from "react-toastify";
const LoginPage = () => {
  
  let navigate = useNavigate();
  let { register, handleSubmit, errors, getLoginData,emptyError } = useAuth();

  return (
    <div className="min-h-screen text-white flex flex-col lg:flex-row font-font1">
      {/* Left Section - Hero */}
      <div className="hidden md:flex flex-1 p-6 sm:p-8 lg:p-12 border-r bg-[#111111] flex-col">
        <div>
          <div className="flex items-center gap-3 mb-10 lg:mb-20">
            <div className="bg-[#C8F400] p-3 rounded-2xl">
              <Zap className="w-4.5 h-4.5 text-black fill-black" />
            </div>
            <span className="text-2xl font-bold font-font1 tracking-tight">
              Sky<span className="text-[#C8F400]">Mart</span>{" "}
            </span>
          </div>

          <div className="max-w-xl mt-10 lg:mt-29">
            <p className="text-[#C8F400] font-semibold tracking-widest font-font2 text-[14px] mb-5 uppercase">
              Welcome Back
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F7F7F7] leading-tight mb-4">
              Shop the future.
              <br />
              <span className="text-[#C8F400]">Today.</span>
            </h1>
            <p className="text-[#707070] tracking-wide text-[15px] lg:text-[16.3px] font-sans mb-12">
              Thousands of products, lightning-fast delivery, and prices
              that make your wallet happy.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 lg:gap-4">
          {[
            { label: "Products", value: "20K+" },
            { label: "Users", value: "50K+" },
            { label: "Rating", value: "4.9★" },
          ].map((stat, i) => (
            <div
              key={i}
              className="border bg-[#111111] border-white rounded-2xl px-3 lg:px-6 py-3 lg:py-3.5 text-center"
            >
              <div className="text-[18px] lg:text-[20px] font-bold text-[#C8F400] ">
                {stat.value}
              </div>
              <div className="text-[12px] lg:text-[14px] font-sans font-semibold tracking-tighter text-[#6B6C6A]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile-only compact logo header */}
      <div className="flex md:hidden items-center gap-3 px-6 pt-8">
        <div className="bg-[#C8F400] p-2.5 rounded-2xl">
          <Zap className="w-4 h-4 text-black fill-black" />
        </div>
        <span className="text-xl font-bold font-font1 tracking-tight">
          Sky<span className="text-[#C8F400]">Mart</span>
        </span>
      </div>

      {/* Right Section - LoginPage Form */}
      <div className="w-full md:w-1/2 flex-1 flex items-center justify-center p-6 sm:p-8 bg-[#0D0D0D] relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#D4FF00]/5 blur-[120px]" />

        <div className="w-full max-w-113 p-6 sm:p-8 rounded-4xl bg-[#111111] border border-[#292929] relative z-10">
          <div className="mb-7">
            <h2 className="text-xl sm:text-2xl font-bold mb-1">Sign in</h2>
            <p className="text-gray-500 text-sm sm:text-[15px]">
              Enter your credentials to continue
            </p>
          </div>

          <form
            onSubmit={handleSubmit(getLoginData,emptyError)}
            className="flex flex-col gap-5 sm:gap-6"
          >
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

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                {...register("password", {
                  required: "password is required!",
                })}
                type="password"
                placeholder="Password"
                className="w-full bg-[#1D1D1D] border border-[#343434] rounded-2xl py-2.5 pl-12 pr-4 outline-none focus:border-[#C8F400]/50 transition-colors placeholder:text-[#616161]"
              />
              <Eye className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-300" />
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer bg-[#D4FF00] hover:bg-[#b8de00] text-black font-bold py-3 rounded-2xl flex items-center justify-center gap-2 transition-all group"
            >
              Sign in{" "}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <p className="text-center mt-8 text-gray-500 text-sm sm:text-base">
            Don't have an account?{" "}
            <button
              onClick={() => {
                navigate("/register");
              }}
              className="text-[#D4FF00] hover:underline cursor-pointer font-semibold"
            >
              Create one
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;