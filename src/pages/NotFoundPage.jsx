"use strict";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="container-fluid flex-grow-1 d-flex flex-column align-items-center justify-content-center">
      <title>Page Not Found | Up in Space!</title>
      <h1 className="text-center">Page not found</h1>
      <Link className="btn btn-primary mt-3" to="/">
        Back to Home
      </Link>
    </main>
  );
}
