"use strict";
import { Link } from "react-router-dom";

export default function PlanetNotFound() {
  return (
    <main className="container-fluid flex-grow-1 d-flex flex-column align-items-center justify-content-center">
      <h1 className="text-center">We couldn't find that planet.</h1>
      <Link className="btn btn-primary mt-3" to="/explorer">
        Back to planet selection
      </Link>
    </main>
  );
}
