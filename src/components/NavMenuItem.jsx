"use strict";
import { NavLink } from "react-router-dom";

export default function NavMenuItem({ link, onNavigate }) {
  return (
    <li className="nav-item me-3">
      <NavLink className="nav-link" to={link.to} end={link.end} onClick={onNavigate}>
        {link.text}
      </NavLink>
    </li>
  );
}
