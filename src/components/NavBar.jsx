"use strict";
import { useState } from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth.js";
import { NAV_LINKS } from "../navLinks.js";
import NavMenu from "./NavMenu.jsx";

export default function NavBar() {
  const { user, logOut } = useAuth();
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const visibleLinks = user ? NAV_LINKS : NAV_LINKS.slice(0, 1);

  function handleChangePassword() {
    setNotice("To manage this account, please manage it in your Google account settings.");
  }

  async function handleSignOut() {
    setOpen(false);
    setNotice("");
    await logOut();
  }

  return (
    <header>
      <nav className="navbar navbar-expand-sm navbar-dark" aria-label="Main navigation">
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold" to="/">
            Up in Space!
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            aria-controls="navbarNav"
            aria-expanded={open}
            aria-label="Toggle navigation"
            onClick={() => setOpen((current) => !current)}
          >
            <span className="material-symbols-outlined nav-menu-icon" aria-hidden="true">
              menu
            </span>
          </button>
          <NavMenu
            open={open}
            links={visibleLinks}
            signedIn={Boolean(user)}
            onNavigate={() => setOpen(false)}
            onChangePassword={handleChangePassword}
            onSignOut={handleSignOut}
          />
        </div>
      </nav>
      {notice && (
        <div className="alert alert-warning rounded-0 mb-0 d-flex justify-content-between align-items-center" role="status">
          <span>{notice}</span>
          <button type="button" className="btn-close" aria-label="Dismiss message" onClick={() => setNotice("")}></button>
        </div>
      )}
    </header>
  );
}
