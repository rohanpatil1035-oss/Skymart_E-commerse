import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import PublicRoute from "./PublicRoute";
import RegisterPage from "../pages/RegisterPage";
import LoginPage from "../pages/LoginPage";
import PrivateRoute from "./PrivateRoute";
import HomePage from "../pages/HomePage";
import AboutPage from "../pages/AboutPage";
import ShopingPage from "../pages/ShopingPage";
import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import ProductDetail from "../pages/ProductDetail";
import Contact from "../pages/Contact";
const AppRoutes = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <PublicRoute />,
      children: [
        {
          path: "",
          element: <AuthLayout />,
          children: [
            {
              path: "",
              element: <LoginPage />,
            },
            {
              path: "register",
              element: <RegisterPage />,
            },
          ],
        },
      ],
    },

    {
      path: "/main",
      element: <PrivateRoute />,
      children: [
        {
          path: "",
          element: <MainLayout />,
          children: [
            {
              path: "home",
              element: <HomePage />,
            },
            {
              path: "about",
              element: <AboutPage />,
            },

            {
              path: "products",
              element: <ShopingPage />,
            },
            {
              path: "contact",
              element: <Contact />,
            },
            {
              path: "products/:id",
              element: <ProductDetail />,
            },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
