"use strict";
import { REPO_URL } from "../navLinks.js";
import { assetUrl } from "../assetUrl.js";

export default function FooterRepo() {
  return (
    <div className="footer-column col m-0 pt-3 pb-3 footer-external d-flex">
      <img className="github-logo" src={assetUrl("content/img/github_logo.svg")} alt="Github Logo" />
      <a className="fs-5 repo-link" href={REPO_URL}>
        Github Repository
      </a>
    </div>
  );
}
