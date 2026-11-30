"use strict";
import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth.js";
import Spinner from "./Spinner.jsx";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <main className="flex-grow-1 d-flex">
        <Spinner className="flex-grow-1 fs-4" label="Checking your account..." />
      </main>
    );
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;
}
