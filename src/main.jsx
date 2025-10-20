// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import "./index.css";
// import { RouterProvider } from "react-router-dom";
// import { router } from "./router";
// import { ThemeProvider } from "./context/ThemeContext";
// import  { Toaster } from 'react-hot-toast';

// createRoot(document.getElementById("root")).render(
//   <ThemeProvider>
//     <RouterProvider router={router} />
//     <Toaster />
//   </ThemeProvider>
// );



import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { ThemeProvider } from "./context/ThemeContext";
import { Toaster } from "react-hot-toast";
import { GoogleOAuthProvider } from "@react-oauth/google";

// Replace with your actual Google Client ID
const GOOGLE_CLIENT_ID = "844932223931-3l1ine2hirhs4qolkrbr2metqj3o8lc6.apps.googleusercontent.com";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <ThemeProvider>
        <RouterProvider router={router} />
        <Toaster />
      </ThemeProvider>
    </GoogleOAuthProvider>
  </StrictMode>
);
