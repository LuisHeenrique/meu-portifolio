
import { ArrowDown, Github, Linkedin } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        <span className="availability">
          <span className="availability-dot"></span>
          ESTUDANTE DE ADS
        </span>

        <p className="hero-greeting">Olá, meu nome é Luis Henrique.</p>

        <h1>
          Desenvolvendo
          <br />
          soluções através da
          <br />
          <span>tecnologia.</span>
        </h1>

        <p className="hero-description">
          Estudante de Análise e Desenvolvimento de Sistemas,
          com foco em desenvolvimento de software, Java,
          orientação a objetos e construção de aplicações.
        </p>

        <div className="hero-buttons">
          <a href="#projetos" className="btn-primary">
            Conheça meus projetos
            <ArrowDown size={17} />
          </a>

          <a href="https://github.com/LuisHeenrique"
             target="_blank"
             rel="noreferrer"
             className="btn-secondary">
            <Github size={18} />
            GitHub
          </a>
        </div>

        <div className="hero-social">
          <a href="https://github.com/LuisHeenrique" target="_blank" rel="noreferrer">
            <Github size={20} />
          </a>
          <a href="#" aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="code-card">
          <div className="code-header">
            <span></span>
            <span></span>
            <span></span>
            <p>developer.ts</p>
          </div>

          <div className="code-content">
            <p><span className="code-purple">const</span> developer = {"{"}</p>
            <p className="indent">name: <span className="code-green">"Luis Henrique"</span>,</p>
            <p className="indent">area: <span className="code-green">"Software Development"</span>,</p>
            <p className="indent">studying: <span className="code-green">"ADS"</span>,</p>
            <p className="indent">focus: [</p>
            <p className="indent-2"><span className="code-orange">"Java"</span>,</p>
            <p className="indent-2"><span className="code-orange">"Spring Boot"</span>,</p>
            <p className="indent-2"><span className="code-orange">".NET"</span>,</p>
            <p className="indent-2"><span className="code-orange">"React"</span></p>
            <p className="indent">]</p>
            <p>{"};"}</p>
          </div>
        </div>
        <div className="visual-decoration decoration-one"></div>
        <div className="visual-decoration decoration-two"></div>
      </div>
    </section>
  );
}
