"use strict";
import { Link, useOutletContext, useParams } from "react-router-dom";
import { assetUrl } from "../assetUrl.js";
import PlanetNotFound from "./PlanetNotFound.jsx";

export default function PlanetSummary() {
  const { planets } = useOutletContext();
  const { planetId } = useParams();
  const planet = planets.find((item) => item.id === planetId);

  if (!planet) {
    return <PlanetNotFound />;
  }

  return (
    <main className="container-fluid flex-grow-1 d-flex flex-column py-2 justify-content-evenly">
      <title>{`${planet.name} | Up In Space!`}</title>
      <Link to="/explorer" className="back-button material-symbols-outlined" aria-label="Back to planet selection">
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
      <p className="text-center fs-5">{planet.summary}</p>
      <Link className="btn btn-primary mx-auto d-block" to={`/explorer/${planet.id}/details`}>
        {`Learn more about ${planet.name}`}
      </Link>
    </main>
  );
}
