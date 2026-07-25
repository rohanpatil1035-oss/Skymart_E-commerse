import React from "react";
import { FaShoppingBag } from "react-icons/fa";

const LoadingPage = () => {
  return (
    <div className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center bg-[#0d0d0d]">

      <div className="flex flex-col items-center">

        {/* Logo */}
        <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#baff00] shadow-[0_0_40px_rgba(186,255,0,0.25)]">
          <FaShoppingBag className="text-4xl text-black" />
        </div>

        {/* Brand */}
        <h1 className="text-3xl font-bold tracking-wide text-white">
          Shop<span className="text-[#baff00]">Ease</span>
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Loading your shopping experience...
        </p>

        {/* Loader */}
        <div className="mt-8 h-1.5 w-52 overflow-hidden rounded-full bg-[#242424]">
          <div className="h-full w-1/2 animate-loading rounded-full bg-[#baff00]"></div>
        </div>

        {/* Loading text */}
        <p className="mt-4 text-xs tracking-widest text-gray-600">
          PLEASE WAIT
        </p>

      </div>
    </div>
  );
};

export default LoadingPage;