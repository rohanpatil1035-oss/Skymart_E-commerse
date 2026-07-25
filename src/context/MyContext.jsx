import { createContext, useState } from "react";

export const MyStore = createContext();

export const ContextProvider = ({ children }) => {
  const [registeredUsers, setRegisteredUsers] = useState(
    JSON.parse(localStorage.getItem("registeredUsers")) || [],
  );
  const [loggedUser, setLoggedUser] = useState(
    JSON.parse(localStorage.getItem("loggedUser")),
  );
  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem("cartItems")) || [],
  );
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [productsData, setProductsData] = useState([]);

  return (
    <MyStore.Provider
      value={{
        productsData,
        setProductsData,
        registeredUsers,
        isCartOpen,
        setIsCartOpen,
        setRegisteredUsers,
        loggedUser,
        setLoggedUser,
        cartItems,
        setCartItems,
      }}
    >
      {children}
    </MyStore.Provider>
  );
};
