
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

export default function Contact() {
    return (
        <section className="section contact" id="contato">
            <div className="section-heading">
                <span className="section-label">VAMOS CONVERSAR</span>

                <h2>
                    Entre em <span>contato</span>
                </h2>

                <p>
                    Estou aberto a oportunidades profissionais,
                    novos desafios e conexões na área de tecnologia.
                </p>
            </div>

            <div className="contact-links">
                <a href="mailto:luishenriquecardoso@rede.ulbra.br">
                    <Mail size={22} />

                    <span>
                        <strong>E-mail</strong>
                        <small>luishenriquecardoso@rede.ulbra.br</small>
                    </span>

                    <ArrowUpRight size={18} />
                </a>

                <a
                    href="https://github.com/LuisHeenrique"
                    target="_blank"
                    rel="noreferrer"
                >
                    <Github size={22} />

                    <span>
                        <strong>GitHub</strong>
                        <small>Confira meus projetos</small>
                    </span>

                    <ArrowUpRight size={18} />
                </a>

                <a
                    href="https://www.linkedin.com/in/lu%C3%ADs-henrique-a23bb1287/"
                    target="_blank"
                    rel="noreferrer"
                >
                    <Linkedin size={22} />

                    <span>
                        <strong>LinkedIn</strong>
                        <small>Conecte-se comigo</small>
                    </span>

                    <ArrowUpRight size={18} />
                </a>
            </div>
        </section>
    );
}
