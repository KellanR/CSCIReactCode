"use strict";
import useAuth from "../hooks/useAuth.js";
import { NAV_LINKS } from "../navLinks.js";
import FooterLinks from "./FooterLinks.jsx";
import FooterRepo from "./FooterRepo.jsx";

export default function Footer() {
  const { user } = useAuth();
  const visibleLinks = user ? NAV_LINKS : NAV_LINKS.slice(0, 1);

  return (
    <footer className="footer container-fluid bg-dark text-light d-flex flex-column rounded-top-4 pt-3">
      <div className="container-fluid d-flex flex-grow-1">
        <div className="row">
          <FooterLinks links={visibleLinks} />
          <p className="footer-column col p-3 fs-5 footer-statement">
            "Showing the complicated cosmos, one step at a time."
          </p>
          <FooterRepo />
        </div>
      </div>
      <p className="text-center mb-0 py-2">2026 Kellan Rutherford Jr.</p>
    </footer>
  );
}
