import React, { useContext } from "react";
import { Zap, ShoppingCart, LogOut } from "lucide-react";
import { NavLink, useNavigate } from "react-router";
import { MyStore } from "../context/MyContext";
import { toast } from "react-toastify";

const Navbar = () => {
  let { setLoggedUser, loggedUser,cartItems,setIsCartOpen } = useContext(MyStore);
  return (
    <div className="bg-[rgb(10,10,10)] sticky top-0 z-50 flex justify-center">
      <nav className="bg-[rgb(10,10,10)] w-300 border-b border-white/10 px-8 py-4 flex items-center justify-between font-sans ">
        {/* Left: Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-[#D4FF00] p-1.5 rounded-full">
            <Zap className="w-5 h-5 text-black fill-black" />
          </div>
          <span className="text-2xl font-font1 font-bold tracking-tight text-white">
            Sky<span className="text-[#D4FF00]">Mart</span>
          </span>
        </div>

        {/* Center: Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink
            to={"/main/home"}
            className={({ isActive }) =>
              isActive
                ? "cursor-pointer text-[#C8F400] font-semibold transition-colors"
                : "cursor-pointer text-gray-400 font-semibold transition-colors"
            }
          >
            Home
          </NavLink>
          <NavLink
            to={"/main/products"}
            className={({ isActive }) =>
              isActive
                ? "cursor-pointer text-[#C8F400] font-semibold transition-colors"
                : "cursor-pointer text-gray-400 font-semibold transition-colors"
            }
          >
            Shop
          </NavLink>
          <NavLink
            to={"/main/about"}
            className={({ isActive }) =>
              isActive
                ? "cursor-pointer text-[#C8F400] font-semibold transition-colors"
                : "cursor-pointer text-gray-400 font-semibold transition-colors"
            }
          >
            About
          </NavLink>
        </div>

        {/* Right: User Actions */}
        <div className="flex items-center gap-4">
          {/* Profile */}
          <button className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl py-2 pl-2 pr-4 hover:bg-white/10 transition-all group">
            <div className="w-8 h-8 rounded-full bg-[#D4FF00] flex items-center justify-center text-black font-bold text-sm">
              {loggedUser.avatar}
            </div>
            <span className="text-sm font-medium text-white">
              {loggedUser.name}
            </span>
          </button>

          {/* Cart */}
          <button onClick={()=>{
            setIsCartOpen(true)
          }} className="p-3 cursor-pointer relative bg-white/5 border border-white/10 rounded-2xl text-white hover:bg-white/10 transition-all">
            {cartItems.length!=0 && <span className="absolute left-8 bottom-7 bg-[#D4FF00] text-xs font-semibold text-black h-5 w-5 flex justify-center items-center rounded-full">{cartItems.length}</span>}
            <ShoppingCart className="w-5 h-5" />
          </button>

          {/* Logout */}
          <button
            onClick={() => {
              localStorage.removeItem("loggedUser");
              setLoggedUser(null);
              toast.success("Logged out. See you soon! 👋");
            }}
            className="p-3 cursor-pointer bg-white/5 border border-white/10 rounded-2xl text-white hover:bg-white/10 transition-all"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
