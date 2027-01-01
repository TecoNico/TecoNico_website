import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export const links = [
  { to: "/capabilities", label: "Capabilities" },
  { to: "/case-studies", label: "Example builds" },
  { to: "/process", label: "How we work" },
  { to: "/about", label: "Security and about" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="wrap header-row">
        <Link to="/" className="brand"><img src="/logo.png" alt="" width="42" height="36" />TecoNico</Link>
        <button className="menu-button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <nav id="nav" className={open ? "nav open" : "nav"} aria-label="Main">
          {links.map((l) => <NavLink key={l.to} to={l.to}>{l.label}</NavLink>)}
          <Link to="/contact" className="button small">Book a diagnostic</Link>
        </nav>
      </div>
    </header>
  );
}
