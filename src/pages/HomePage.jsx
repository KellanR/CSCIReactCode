"use strict";
import LoginPanel from "../components/LoginPanel.jsx";

export default function HomePage() {
  return (
    <main className="mb-3 container-fluid flex-grow-1 d-flex flex-column pt-3">
      <title>Up in Space!</title>
      <h1 className="text-center mb-4">Welcome to the Space Explorer!</h1>
      <LoginPanel />
    </main>
  );
}
