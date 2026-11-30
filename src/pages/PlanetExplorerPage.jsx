"use strict";
import { Outlet } from "react-router-dom";
import usePlanets from "../hooks/usePlanets.js";
import Spinner from "../components/Spinner.jsx";

export default function PlanetExplorerPage() {
  const { planets, loading, error } = usePlanets(true);

  if (loading) {
    return (
      <main className="flex-grow-1 d-flex">
        <title>Planet Explorer | Up in Space!</title>
        <Spinner className="flex-grow-1 fs-4" />
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex-grow-1 d-flex flex-column align-items-center justify-content-center">
        <title>Planet Explorer | Up in Space!</title>
        <p className="text-danger fw-bold fs-4 text-center" role="alert">
          Uh oh! We couldn't load the planets...
        </p>
        <p className="text-center">{error}</p>
      </main>
    );
  }

  return <Outlet context={{ planets }} />;
}
