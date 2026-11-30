"use strict";
import { Link, useOutletContext, useParams } from "react-router-dom";
import { assetUrl } from "../assetUrl.js";
import PlanetNotFound from "./PlanetNotFound.jsx";
import PropertyTable from "./PropertyTable.jsx";

export default function PlanetDetails() {
  const { planets } = useOutletContext();
  const { planetId } = useParams();
  const planet = planets.find((item) => item.id === planetId);

  if (!planet) {
    return <PlanetNotFound />;
  }

  const rows = [
    ["Mass", planet.massKg],
    ["Diameter", planet.diameterKm],
    ["Orbital Period", planet.orbitalPeriod],
    ["Distance from the Sun", planet.distanceFromSun],
    ["Moons", planet.moons],
  ];

  return (
    <main className="container-fluid flex-grow-1 d-flex flex-column py-2 justify-content-evenly">
      <title>{`${planet.name} Details | Up In Space!`}</title>
      <Link
        to={`/explorer/${planet.id}`}
        className="back-button material-symbols-outlined"
        aria-label={`Back to ${planet.name}`}
      >
        arrow_back
      </Link>
      <h1 className="text-center">{planet.name}</h1>
      <figure className="detail-figure">
        <img
          className="detail-img img-fluid mb-3 mx-auto d-block"
          src={assetUrl(planet.image)}
          alt={`A picture of ${planet.name}.`}
        />
        <figcaption className="figure-caption-text">{planet.imageCredit}</figcaption>
      </figure>
      <PropertyTable rows={rows} />
      <p>
        Source:{" "}
        <cite>
          <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/index.html">NASA Planetary Fact Sheet</a>
        </cite>
      </p>
    </main>
  );
}
