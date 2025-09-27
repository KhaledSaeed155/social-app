import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import CounterContextProvider from "./Components/Context/CounterContext.jsx";
import TokenContextProvider from "./Components/Context/TokenContext.jsx";
import PostContextProvider from "./Components/Context/PostContext.jsx";
import { Toaster } from "react-hot-toast";

createRoot(document.getElementById("root")).render(
  <TokenContextProvider>
    <PostContextProvider>
      <CounterContextProvider>
        <App />
        <Toaster
  position="top-right"
  reverseOrder={false}
/>
      </CounterContextProvider>
    </PostContextProvider>
  </TokenContextProvider>
);
