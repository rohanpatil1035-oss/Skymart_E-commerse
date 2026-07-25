import React, { useContext } from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import CartPage from "../pages/CartPage";
import { MyStore } from "../context/MyContext";

const MainLayout = () => {
  let { isCartOpen, setIsCartOpen } = useContext(MyStore);
  return (
    <div>
      {isCartOpen && (
        <div className="grid bg-black/20 grid-cols-[4fr_1.5fr] fixed top-0 left-0 h-screen w-screen z-100">
          <div onClick={()=>setIsCartOpen(false)} className=" backdrop-blur-md"></div>
          <div className="bg-white animate-slideIn">
            <CartPage />
          </div>
        </div>
      )}
      <Navbar />
      <Outlet />
    </div>
  );
};

export default MainLayout;
