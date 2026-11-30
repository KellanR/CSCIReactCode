"use strict";
import { NavLink } from "react-router-dom";

export default function FooterLinks({ links }) {
  return (
    <nav className="footer-column pt-2 col fw-bold footer-links" aria-label="Footer navigation">
      {links.map((link) => (
        <NavLink className="footer-link-redirect" to={link.to} end={link.end} key={link.to}>
          {link.text}
        </NavLink>
      ))}
    </nav>
  );
}
