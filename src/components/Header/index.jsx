import { Link, useLocation } from "react-router-dom";
import { PiStarFourFill, PiStarFourBold } from "react-icons/pi";
import './style.css';

export default function Header() {
  const location = useLocation();

  const links = [
    { path: "/", label: "Início" },
    { path: "/arquitetura", label: "Arquitetura" },
    { path: "/documentacao", label: "Documentação" },
    { path: "/contato", label: "Contato" },
  ];

  return (
    <nav>
      <div>
        {links.map((link) => (
          <Link
            key={link.path}
            className={`link ${location.pathname === link.path ? "active" : ""}`}
            to={link.path}
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            {location.pathname === link.path ? <PiStarFourFill /> : <PiStarFourBold />}
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}