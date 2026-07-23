import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AuthContextProvider from "./context/AuthContext.jsx";

createRoot(document.getElementById("root")).render( 

  <>
  <AuthContextProvider>
    <App />
  </AuthContextProvider>,
  <ToastContainer position="top-center" autoClose={2500} theme="light" />,
  </>
);
