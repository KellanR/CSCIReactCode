"use strict";
import { Link } from "react-router-dom";
import { assetUrl } from "../assetUrl.js";

export default function PlanetCard({ planet }) {
  return (
    <div className="planet-selection-holder container border rounded-5 text-light bg-dark flex-column justify-content-center align-items-center">
      <figure>
        <img
          className="card-img rounded-5 img-fluid mb-3"
          src={assetUrl(planet.image)}
          alt={`A picture of ${planet.name}.`}
        />
        <figcaption className="figure-caption-text text-light">{planet.imageCredit}</figcaption>
      </figure>
      <Link className="btn btn-primary mb-3 selector-button" to={`/explorer/${planet.id}`}>
        {planet.name}
      </Link>
    </div>
  );
}
