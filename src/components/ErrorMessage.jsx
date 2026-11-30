"use strict";
export default function ErrorMessage({ children }) {
  if (!children) {
    return null;
  }
  return (
    <p className="text-danger fw-bold fs-5 mt-3 text-center" role="alert">
      {children}
    </p>
  );
}
