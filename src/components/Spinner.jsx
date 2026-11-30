"use strict";
export default function Spinner({ label = "Loading...", className = "" }) {
  return (
    <div className={`d-flex align-items-center justify-content-center gap-2 ${className}`} role="status">
      <div className="spinner-border" aria-hidden="true"></div>
      <strong>{label}</strong>
    </div>
  );
}
