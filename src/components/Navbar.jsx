import React, { useContext, useState } from "react";
import { Zap, ShoppingCart, LogOut, Menu, X } from "lucide-react";
import { NavLink, useNavigate } from "react-router";
import { MyStore } from "../context/MyContext";
import { toast } from "react-toastify";

const Navbar = () => {
  let { setLoggedUser, loggedUser, cartItems, setIsCartOpen } = useContext(MyStore);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "cursor-pointer text-[#C8F400] font-semibold transition-colors"
      : "cursor-pointer text-gray-400 font-semibold transition-colors";

  return (
    <div className="bg-[rgb(10,10,10)] sticky top-0 z-50 flex justify-center">
      <nav className="bg-[rgb(10,10,10)] w-full max-w-[1200px] border-b border-white/10 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-between font-sans">
        {/* Left: Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-[#D4FF00] p-1.5 rounded-full">
            <Zap className="w-5 h-5 text-black fill-black" />
          </div>
          <span className="text-xl sm:text-2xl font-font1 font-bold tracking-tight text-white">
            Sky<span className="text-[#D4FF00]">Mart</span>
          </span>
        </div>

        {/* Center: Navigation Links (desktop) */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to={"/main/home"} className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to={"/main/products"} className={navLinkClass}>
            Shop
          </NavLink>
          <NavLink to={"/main/about"} className={navLinkClass}>
            About
          </NavLink>
        </div>

        {/* Right: User Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Profile - collapse to avatar-only on small screens */}
          <button className="flex items-center gap-2 sm:gap-3 bg-white/5 border border-white/10 rounded-2xl py-2 pl-2 pr-2 sm:pr-4 hover:bg-white/10 transition-all group">
            <div className="w-8 h-8 shrink-0 rounded-full bg-[#D4FF00] flex items-center justify-center text-black font-bold text-sm">
              {loggedUser.avatar}
            </div>
            <span className="hidden sm:inline text-sm font-medium text-white">
              {loggedUser.name}
            </span>
          </button>

          {/* Cart */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="p-2.5 sm:p-3 cursor-pointer relative bg-white/5 border border-white/10 rounded-2xl text-white hover:bg-white/10 transition-all"
          >
            {cartItems.length != 0 && (
              <span className="absolute left-6 bottom-6 sm:left-8 sm:bottom-7 bg-[#D4FF00] text-xs font-semibold text-black h-5 w-5 flex justify-center items-center rounded-full">
                {cartItems.length}
              </span>
            )}
            <ShoppingCart className="w-5 h-5" />
          </button>

          {/* Logout - hidden on very small screens, shown from sm up */}
          <button
            onClick={() => {
              localStorage.removeItem("loggedUser");
              setLoggedUser(null);
              toast.success("Logged out. See you soon! 👋");
            }}
            className="hidden sm:block p-2.5 sm:p-3 cursor-pointer bg-white/5 border border-white/10 rounded-2xl text-white hover:bg-white/10 transition-all"
          >
            <LogOut className="w-5 h-5" />
          </button>

          {/* Hamburger - mobile only */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2.5 cursor-pointer bg-white/5 border border-white/10 rounded-2xl text-white hover:bg-white/10 transition-all"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[rgb(10,10,10)] border-b border-white/10 flex flex-col items-center gap-4 py-6 z-40">
          <NavLink to={"/main/home"} className={navLinkClass} onClick={() => setMobileMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to={"/main/products"} className={navLinkClass} onClick={() => setMobileMenuOpen(false)}>
            Shop
          </NavLink>
          <NavLink to={"/main/about"} className={navLinkClass} onClick={() => setMobileMenuOpen(false)}>
            About
          </NavLink>
          {/* Logout shown here on mobile since it's hidden in the top bar */}
          <button
            onClick={() => {
              localStorage.removeItem("loggedUser");
              setLoggedUser(null);
              toast.success("Logged out. See you soon! 👋");
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-2 text-gray-400 font-semibold sm:hidden"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default Navbar;