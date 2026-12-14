import { ArrowDown, Github, Linkedin } from "lucide-react";

const linkedinUrl = "https://www.linkedin.com/in/lu%C3%ADs-henrique-a23bb1287/";

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        <span className="availability">
          <span className="availability-dot"></span>
          ABERTO A OPORTUNIDADES EM TECNOLOGIA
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
          Estudante de Análise e Desenvolvimento de Sistemas, com experiência
          prática em projetos web, APIs e aplicações mobile. Tenho interesse
          em desenvolvimento de software, lógica de programação e construção
          de soluções que resolvam problemas reais.
        </p>

        <div className="hero-buttons">
          <a href="#projetos" className="btn-primary">
            Conheça meus projetos
            <ArrowDown size={17} />
          </a>

          <a
            href="https://github.com/LuisHeenrique"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            <Github size={18} />
            GitHub
          </a>
        </div>

        <div className="hero-social">
          <a href="https://github.com/LuisHeenrique" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn">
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
            <p className="indent-2"><span className="code-orange">"C# / .NET"</span>,</p>
            <p className="indent-2"><span className="code-orange">"Kotlin"</span>,</p>
            <p className="indent-2"><span className="code-orange">"React / TypeScript"</span></p>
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
