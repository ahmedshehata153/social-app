import { router } from "./component/routing/routing";
import { RouterProvider } from "react-router-dom";
import LoginContextProvider from "./context/logincontext/logincontext";
import { ToastContainer } from "react-toastify";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { useContext } from "react";
import { DarkModeContext } from "./context/logincontext/darkMode";

import "./App.css";

function App() {
  const Query = new QueryClient();
  const { isDark } = useContext(DarkModeContext);
  return (
    <>
      <div className={isDark ? "dark" : "light"}>
        <QueryClientProvider client={Query}>
          <LoginContextProvider>
            <RouterProvider router={router} />
            <ToastContainer />
          </LoginContextProvider>
        </QueryClientProvider>
      </div>
    </>
  );
}

export default App;
