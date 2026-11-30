"use strict";
import { useState } from "react";
import useAuth from "../hooks/useAuth.js";
import Spinner from "./Spinner.jsx";
import ErrorMessage from "./ErrorMessage.jsx";
import { assetUrl } from "../assetUrl.js";

export default function LoginPanel() {
  const { user, loading, signIn, logOut } = useAuth();
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");

  async function run(action) {
    setError("");
    setWorking(true);
    try {
      await action();
    } catch (err) {
      setError(`Error: ${err.message}`);
    } finally {
      setWorking(false);
    }
  }

  const busy = loading || working;

  return (
    <div className="container border rounded-5 text-light bg-dark d-flex flex-column justify-content-center align-items-center w-auto py-3">
      <p className="fw-bold fs-1 mb-0">Login</p>
      <img src={assetUrl("content/img/planet_logo.svg")} alt="Website Logo" className="img-fluid mb-3" />
      <p className="fw-bold fs-5 mb-3 w-75 text-center">
        {user ? `Welcome! ${user.displayName}` : "Please enter your credentials to access the Space Explorer."}
      </p>
      {user ? (
        <button type="button" className="btn btn-primary" onClick={() => run(logOut)} disabled={busy}>
          Log out
        </button>
      ) : (
        <button type="button" className="btn btn-primary" onClick={() => run(signIn)} disabled={busy}>
          Sign in with Google
        </button>
      )}
      {busy && <Spinner className="mt-3" label="Please wait..." />}
      <ErrorMessage>{error}</ErrorMessage>
    </div>
  );
}
