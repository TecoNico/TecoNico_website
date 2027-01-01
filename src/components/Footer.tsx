import { Link } from "react-router-dom";
import { links } from "./Header";
import { EMAIL, PHONE, WHATSAPP } from "../site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="brand"><img src="/logo.png" alt="" width="42" height="36" />TecoNico</p>
          <p className="muted">AI engineering and automation.<br />Jaipur, India. Remote delivery worldwide.</p>
        </div>
        <nav aria-label="Footer">
          {links.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
          <Link to="/contact">Contact</Link>
        </nav>
        <div className="footer-links">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={`tel:${PHONE.replace(/ /g, "")}`}>{PHONE}</a>
          <a href={`https://wa.me/${WHATSAPP}`}>WhatsApp</a>
          <a href="https://www.linkedin.com/company/67183393/">LinkedIn</a>
          <a href="https://github.com/TecoNico">GitHub</a>
        </div>
      </div>
      <div className="wrap footer-end">
        <span>© 2027 TecoNico Private Limited</span>
        <Link to="/privacy">Privacy policy</Link>
        <Link to="/terms">Terms of engagement</Link>
      </div>
    </footer>
  );
}
