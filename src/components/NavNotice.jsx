"use strict";
export default function NavNotice({ message, onDismiss }) {
  if (!message) {
    return null;
  }
  return (
    <div className="alert alert-warning rounded-0 mb-0 d-flex justify-content-between align-items-center" role="status">
      <span>{message}</span>
      <button type="button" className="btn-close" aria-label="Dismiss message" onClick={onDismiss}></button>
    </div>
  );
}
