import { createRoot } from "react-dom/client";
import { router } from "@/app/routes";
import { AuthProvider } from "@/app/contexts/AuthContext";
import "./styles/index.css";
import { RouterProvider } from "react-router";

createRoot(document.getElementById("root")!).render(
  <AuthProvider>
    <RouterProvider router={router} />
  </AuthProvider>
);
