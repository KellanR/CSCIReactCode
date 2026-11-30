"use strict";
import { NavLink } from "react-router-dom";

export default function NavMenu({ open, links, signedIn, onNavigate, onChangePassword, onSignOut }) {
  return (
    <div className={`navbar-collapse collapse${open ? " show" : ""}`} id="navbarNav">
      <ul className="navbar-nav align-items-sm-center">
        {links.map((link) => (
          <li className="nav-item me-3" key={link.to}>
            <NavLink className="nav-link" to={link.to} end={link.end} onClick={onNavigate}>
              {link.text}
            </NavLink>
          </li>
        ))}
        {signedIn && (
          <>
            <li>
              <button type="button" className="btn nav-action me-2" onClick={onChangePassword}>
                Change Password
              </button>
            </li>
            <li>
              <button type="button" className="btn nav-action" onClick={onSignOut}>
                Sign Out
              </button>
            </li>
          </>
        )}
      </ul>
    </div>
  );
}
