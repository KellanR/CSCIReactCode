"use strict";
import { useOutletContext } from "react-router-dom";
import PlanetCard from "./PlanetCard.jsx";

export default function PlanetSelector() {
  const { planets } = useOutletContext();

  return (
    <main className="container-fluid flex-grow-1 flex-wrap align-items-center justify-content-center py-3">
      <title>Planet Explorer | Up in Space!</title>
      <h1 className="text-center">Planet Selection</h1>
      <p className="fs-5 text-center">Please, select a planet to explore the details about!</p>
      <div className="container d-flex flex-wrap justify-content-evenly align-items-center">
        {planets.map((planet) => (
          <PlanetCard planet={planet} key={planet.id} />
        ))}
      </div>
    </main>
  );
}
