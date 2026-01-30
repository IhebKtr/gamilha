import { createBrowserRouter } from "react-router";
import { Home } from "@/app/pages/Home";
import { Tournaments } from "@/app/pages/Tournaments";
import { Teams } from "@/app/pages/Teams";
import { Coaching } from "@/app/pages/Coaching";
import { Social } from "@/app/pages/Social";
import { Streaming } from "@/app/pages/Streaming";
import { Subscription } from "@/app/pages/Subscription";
import { RootLayout } from "@/app/layouts/RootLayout";
import { Login } from "@/app/pages/Login";
import { Register } from "./pages/Register";
import { AdminDashboard } from "./pages/AdminDashboard";
import { ProfileEdit } from "./pages/ProfileEdit";
import AdminLayout from "./layouts/AdminLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login
  },
  {
    path: "register",
    Component: Register,
  }, {
    path: "admin",
    Component: AdminLayout,
    children: [
      {
        index: true,
        Component: AdminDashboard,
      }]
  },
  {
    path: "/home",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "profile",
        Component: ProfileEdit,
      },
      {
        path: "tournaments",
        Component: Tournaments,
      },
      {
        path: "teams",
        Component: Teams,
      },
      {
        path: "coaching",
        Component: Coaching,
      },
      {
        path: "social",
        Component: Social,
      },
      {
        path: "streaming",
        Component: Streaming,
      },
      {
        path: "subscription",
        Component: Subscription,
      }
    ],
  },
]);