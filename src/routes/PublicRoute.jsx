import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router";
import { MyStore } from "../context/MyContext";

const PublicRoute = () => {
  let { loggedUser } = useContext(MyStore);
  if(loggedUser){
    return <Navigate to={'/main/home'}/>
  }
  return <Outlet />;
};

export default PublicRoute;
