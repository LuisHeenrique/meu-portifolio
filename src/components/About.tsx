
import { GraduationCap, Code2, Target } from "lucide-react";

export default function About() {
  return (
    <section className="section about" id="sobre">
      <div className="section-heading">
        <span className="section-label">CONHEÇA UM POUCO</span>
        <h2>Sobre <span>mim</span></h2>
        <p>Um pouco da minha trajetória na tecnologia.</p>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h3>Transformando conhecimento em soluções.</h3>

          <p>
            Sou estudante de Análise e Desenvolvimento de Sistemas,
            atualmente no quinto semestre, com interesse em desenvolvimento
            de software e construção de aplicações.
          </p>

          <p>
            Durante minha formação, venho desenvolvendo projetos práticos
            utilizando diferentes tecnologias, trabalhando com lógica de
            programação, orientação a objetos, APIs REST e integração
            com bancos de dados.
          </p>

          <p>
            Meu objetivo é continuar evoluindo como desenvolvedor,
            adquirindo experiência profissional e participando da
            criação de soluções tecnológicas.
          </p>
        </div>

        <div className="about-cards">
          <div className="about-card">
            <GraduationCap size={28} />
            <h4>Formação</h4>
            <p>Análise e Desenvolvimento de Sistemas</p>
          </div>

          <div className="about-card">
            <Code2 size={28} />
            <h4>Desenvolvimento</h4>
            <p>Aplicações, APIs REST e projetos práticos</p>
          </div>

          <div className="about-card">
            <Target size={28} />
            <h4>Objetivo</h4>
            <p>Oportunidade de crescimento na área de tecnologia</p>
          </div>
        </div>
      </div>
    </section>
  );
}
