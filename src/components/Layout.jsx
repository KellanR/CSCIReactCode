"use strict";
import { Outlet, useLocation } from "react-router-dom";
import NavBar from "./NavBar.jsx";
import Footer from "./Footer.jsx";

export default function Layout() {
  const { pathname } = useLocation();
  const themeClass = pathname === "/contact" ? "contact-theme" : "";

  return (
    <div className={`min-vh-100 d-flex flex-column ${themeClass}`}>
      <NavBar />
      <Outlet />
      <Footer />
    </div>
  );
}
