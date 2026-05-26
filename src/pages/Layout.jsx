import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "../components/Footer/Footer";
import Navbar from "./Home/Navbar";

export default function Layout() {
  const location = useLocation();
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}
