import { createRoot } from "react-dom/client";
import "./index.css";
import AppRoutes from "./routes/AppRoutes.jsx";
import { ContextProvider } from "./context/MyContext.jsx";
import { ToastContainer, toast } from "react-toastify";
createRoot(document.getElementById("root")).render(
  <ContextProvider>
    <AppRoutes />
    <ToastContainer
      position="bottom-right"
      autoClose={2500}
      hideProgressBar
      closeButton={false}
      newestOnTop
      pauseOnHover
      theme="dark"
      toastClassName="custom-toast"
      bodyClassName="custom-toast-body"
    />
  </ContextProvider>,
);
