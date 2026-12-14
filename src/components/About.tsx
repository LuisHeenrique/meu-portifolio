import { GraduationCap, Code2, Target, BriefcaseBusiness } from "lucide-react";

export default function About() {
  return (
    <section className="section about" id="sobre">
      <div className="section-heading">
        <span className="section-label">CONHEÇA UM POUCO</span>
        <h2>Sobre <span>mim</span></h2>
        <p>Minha trajetória, formação e objetivos profissionais.</p>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h3>Transformando conhecimento em soluções.</h3>

          <p>
            Sou estudante de Análise e Desenvolvimento de Sistemas na ULBRA,
            com previsão de conclusão em dezembro de 2027. Tenho direcionado
            meus estudos para desenvolvimento de software, programação
            orientada a objetos, APIs REST e aplicações web e mobile.
          </p>

          <p>
            Desenvolvo projetos práticos utilizando Java, C#/.NET, Kotlin,
            React e TypeScript. Também participo, em colaboração com outro
            desenvolvedor, da concepção e evolução contínua de uma plataforma
            real de pedidos online, contribuindo desde o levantamento de
            requisitos até o planejamento de novas funcionalidades.
          </p>

          <p>
            Antes de direcionar minha carreira para tecnologia, acumulei
            cinco anos de experiência no setor público de saúde de Arroio do
            Sal, atuando com regulação de consultas e exames, atendimento ao
            público e transporte de pacientes. Essa trajetória fortaleceu
            minhas habilidades de organização, comunicação, responsabilidade
            e resolução de problemas.
          </p>

          <p>
            Busco uma oportunidade na área de tecnologia para aplicar meus
            conhecimentos, aprender com outros profissionais e contribuir
            para o desenvolvimento de soluções.
          </p>
        </div>

        <div className="about-cards">
          <div className="about-card">
            <GraduationCap size={28} />
            <h4>Formação</h4>
            <p>Análise e Desenvolvimento de Sistemas — ULBRA. Conclusão prevista: dezembro de 2027.</p>
          </div>

          <div className="about-card">
            <Code2 size={28} />
            <h4>Desenvolvimento</h4>
            <p>Projetos web, APIs REST, aplicações mobile e integração com bancos de dados.</p>
          </div>

          <div className="about-card">
            <BriefcaseBusiness size={28} />
            <h4>Experiência profissional</h4>
            <p>5 anos no setor público de saúde, com atuação em regulação, atendimento e operações.</p>
          </div>

          <div className="about-card">
            <Target size={28} />
            <h4>Objetivo</h4>
            <p>Oportunidade como desenvolvedor júnior ou estagiário em desenvolvimento de software.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
