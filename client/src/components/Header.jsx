import { Link, NavLink } from "react-router-dom";
import Logo from "./Logo.jsx";
import Icon from "./Icon.jsx";
import { useInbox } from "../hooks/useInbox.jsx";

export default function Header() {
  const { unread } = useInbox();
  return (
    <header className="header">
      <div className="container header-in">
        <Link to="/" aria-label="DropMail"><Logo /></Link>
        <nav className="nav-desktop">
          <NavLink to="/" end>Beranda</NavLink>
          <NavLink to="/inbox">Inbox{unread > 0 && <span className="count">{unread}</span>}</NavLink>
          <NavLink to="/about">Tentang</NavLink>
        </nav>
      </div>
    </header>
  );
}

export function TabBar() {
  const { unread } = useInbox();
  const tabs = [["/", "home", "Beranda"], ["/inbox", "mail", "Inbox"], ["/about", "info", "Tentang"]];
  return (
    <nav className="tabbar" aria-label="Navigasi utama">
      {tabs.map(([to, icon, label]) => (
        <NavLink key={to} to={to} end={to === "/"}>
          <span className="tab-ic"><Icon name={icon} size={20} />{to === "/inbox" && unread > 0 && <i className="dot" />}</span>
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
