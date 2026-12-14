
import { useState } from "react";
import { Github, Linkedin, Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <a href="#inicio" className="logo" onClick={closeMenu}>
        LH<span>.</span>
      </a>

      <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#inicio" onClick={closeMenu}>Início</a>
        <a href="#sobre" onClick={closeMenu}>Sobre mim</a>
        <a href="#habilidades" onClick={closeMenu}>Habilidades</a>
        <a href="#projetos" onClick={closeMenu}>Projetos</a>
        <a href="#contato" onClick={closeMenu}>Contato</a>
      </nav>

      <div className="nav-social">
        <a
          href="https://github.com/LuisHeenrique"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <Github size={19} />
        </a>
        <a
          href="https://www.linkedin.com/in/lu%C3%ADs-henrique-a23bb1287/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <Linkedin size={19} />
        </a>
      </div>

      <button
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </header>
  );
}
