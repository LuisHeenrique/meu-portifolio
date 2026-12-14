import { Store, Smartphone, ListChecks, Rocket, Globe, ExternalLink } from "lucide-react";
import "./CaseStudy.css";

const features = [
  "Cardápio online por categorias, com fotos e preços",
  "Controle de disponibilidade: item que acaba sai do cardápio na hora (Esgotado / Indisponível)",
  "Carrinho de compras e montagem do pedido pelo cliente",
  "Retirada ou entrega, com seleção de bairro e taxa de entrega",
  "Escolha da forma de pagamento: PIX, dinheiro ou cartão",
  "Pedido enviado ao WhatsApp já formatado: itens, endereço, taxa, pagamento e total",
  "Indicador de loja aberta/fechada com horário de funcionamento",
  "Recurso para repetir um pedido anterior",
  "Painel administrativo para gestão do cardápio e da operação",
];

const stack = ["React", "TypeScript", "TanStack Start", "Supabase", "PostgreSQL", "Cloudflare"];

export default function CaseStudy() {
  return (
    <section className="section" id="estudo-de-caso">
      <div className="section-heading">
        <span className="section-label">ESTUDO DE CASO</span>
        <h2>Frango Assado <span>do Jeff</span></h2>
        <p>
          Um sistema de pedidos online criado do zero para o meu próprio negócio,
          em uso real há 3 meses.
        </p>
      </div>

      <div className="case-grid">
        <article className="case-card">
          <Store size={26} />
          <h3>O problema</h3>
          <p>
            Tenho uma casa de frango assado e, antes do projeto, todos os pedidos
            eram anotados à mão, em papel e caneta. Isso gerava retrabalho,
            risco de erro nos itens e no total e nenhuma visão clara do que ainda
            estava disponível no dia.
          </p>
        </article>

        <article className="case-card">
          <Rocket size={26} />
          <h3>A solução</h3>
          <p>
            Eu e meu irmão desenvolvemos uma plataforma web do zero: o cliente
            recebe um link, monta o pedido no cardápio e finaliza pelo WhatsApp com
            tudo organizado. Eu participei da concepção do produto, do levantamento
            de requisitos, das regras de negócio e do desenvolvimento.
          </p>
        </article>

        <article className="case-card case-wide">
          <ListChecks size={26} />
          <h3>Funcionalidades entregues</h3>
          <ul>
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </article>

        <article className="case-card">
          <Smartphone size={26} />
          <h3>Resultado</h3>
          <p>
            A plataforma está no ar e em operação real há 3 meses, substituindo o
            registro manual dos pedidos. A evolução é contínua, guiada pelo uso
            diário no próprio negócio.
          </p>
        </article>

        <article className="case-card">
          <Globe size={26} />
          <h3>Próximo passo</h3>
          <p>
            Integração de pagamento direto na plataforma, para o cliente pagar
            online no momento do pedido, sem depender da confirmação manual.
          </p>
        </article>
      </div>

      <div className="project-tags case-tags">
        {stack.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      <div className="project-actions case-actions">
        <a href="https://www.frangoassadodojeff.com.br" target="_blank" rel="noreferrer">
          <Globe size={17} />
          Ver site em produção
          <ExternalLink size={15} />
        </a>
      </div>
    </section>
  );
}
