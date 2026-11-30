"use strict";
export default function AccountActions({ onChangePassword, onSignOut }) {
  return (
    <>
      <li>
        <button type="button" className="btn nav-action me-2" onClick={onChangePassword}>
          Change Password
        </button>
      </li>
      <li>
        <button type="button" className="btn nav-action" onClick={onSignOut}>
          Sign Out
        </button>
      </li>
    </>
  );
}
