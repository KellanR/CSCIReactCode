import NavMenuItem from './NavMenuItem.jsx'
import AccountActions from './AccountActions.jsx'

export default function NavMenu({ open, links, signedIn, onNavigate, onChangePassword, onSignOut }) {
  return (
    <div className={`navbar-collapse collapse${open ? ' show' : ''}`} id="navbarNav">
      <ul className="navbar-nav align-items-sm-center">
        {links.map((link) => (
          <NavMenuItem key={link.to} link={link} onNavigate={onNavigate} />
        ))}
        {signedIn && <AccountActions onChangePassword={onChangePassword} onSignOut={onSignOut} />}
      </ul>
    </div>
  )
}
