"use strict";
import { assetUrl } from "../assetUrl.js";

export default function FormationPage() {
  return (
    <main className="container-fluid flex-grow-1 d-flex flex-column py-2 justify-content-evenly">
      <title>The Formation | Up in Space!</title>
      <h1 className="text-center">The Formation of Our Solar System!</h1>
      <figure className="detail-figure">
        <img
          src={assetUrl("content/img/planets/solarsystem.jpg")}
          alt="A picture of our solar system"
          className="detail-img img-fluid mb-3 mx-auto d-block"
        />
        <figcaption className="figure-caption-text">NASA\JPL-Caltech</figcaption>
      </figure>
      <p className="text-center fs-5">
        About 4.6 billion years ago, our solar system formed from a giant, rotating cloud of gas and dust called the
        solar nebula. Gravity caused the nebula to collapse and spin faster, flattening into a disk. Most of the
        material gathered at the center to form the Sun, while the remaining dust and gas gradually clumped together to
        form the planets, moons, and other small bodies that make up the solar system today. Closer to the Sun, only
        rocky and metallic materials could survive the heat, forming the small, dense inner planets. Farther out, ices
        and gases survived, allowing the outer planets to grow into massive gas and ice giants.
      </p>
    </main>
  );
}
