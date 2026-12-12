"use client";

import { useState } from "react";
import type { SiteContentData } from "@/lib/content";
import { copy } from "@/lib/redesign-copy";
import { InvestmentReturnChart } from "./InvestmentReturnChart";
import { LeadForm } from "./LeadForm";
import { Nav } from "./Nav";
import { PublicFooter } from "./PublicFooter";
import { Localized, useSiteLanguage } from "./SiteLanguage";
import { TampaBayIntro } from "./TampaBayIntro";

const portugueseSteps = [
  "Conversa. Entendemos seus objetivos, seu orçamento e seu prazo para definir o tipo de projeto que faz sentido.",
  "Terreno. Avaliamos acesso, infraestrutura, drenagem e o que as regras locais permitem construir.",
  "Construção. Escolhemos a construtora e a planta e acompanhamos os custos e as etapas da obra.",
  "Venda ou locação. Avaliamos os números para decidir se vale vender, manter o imóvel alugado ou usá-lo como moradia.",
];

const faqs = [
  ["Posso iniciar o processo morando no Brasil?", "Sim. A conversa inicial, a seleção de terrenos e o acompanhamento do projeto podem começar à distância. Antes de fechar a compra, reúna-se com os profissionais responsáveis pelas etapas jurídicas, fiscais e financeiras do seu caso."],
  ["Como Amanda acompanha o projeto na Flórida?", "Amanda ajuda a avaliar terrenos, conectar você a profissionais locais e acompanhar os principais marcos do projeto, com fotos e atualizações quando disponíveis."],
  ["Quanto tempo leva? Quais são os riscos?", "O prazo depende da análise do terreno, das licenças, da construção e do mercado. Custos e valores de venda podem variar."],
];

const guide = (id: string, locale: string) => `/lifestyle/florida?place=${id}&researched=1&lang=${locale}#city-guide-${id}`;

export function MarketPage({ content, page }: { content: SiteContentData; page: "tampa-bay" | "invest" | "investir" }) {
  const [open, setOpen] = useState(false);
  const { locale } = useSiteLanguage();
  const isPortuguese = page === "investir";
  const isHub = page === "tampa-bay";
  const consult = () => setOpen(true);
  return <Localized><>
    <Nav instagram={content.instagramUrl} cta="Book a Consultation" onLead={consult} />
    <main id="main" lang={isPortuguese ? "pt-BR" : undefined} data-no-translate={isPortuguese || undefined}>
      {isHub ? <>
        <TampaBayIntro onConsult={consult} hub />
        <section className="section florida-services" id="city-guides">
          <div className="container market-pathways">
            <article className="path-card"><h2>Homes and Neighborhoods</h2><p>Find a home and community that fit your everyday life in Tampa Bay.</p><a href={guide("gn-4174757", locale)}>Tampa city guide</a><a href="/buy">Start your Tampa Bay search</a></article>
            <article className="path-card"><h2>Land and Acreage</h2><p>Explore homesites, acreage, and the access, water and zoning checks that come with land.</p><a href={guide("dade-city", locale)}>Dade City guide</a><a href={guide("gn-4178941", locale)}>Zephyrhills city guide</a></article>
            <article className="path-card"><h2>Building and Investing</h2><p>Explore new construction and build-to-sell projects with local guidance.</p><a href="/invest">See How Investing Works</a><a href="/invest#new-construction">Explore new construction</a></article>
          </div>
        </section>
      </> : <>
        <section className="lifestyle-hero market-hero">
          <div className="container">
            <span className="eyebrow">{isPortuguese ? "Investimento imobiliário nos EUA" : "Florida investing & new construction"}</span>
            <h1>{isPortuguese ? copy.investirHero : copy.investHero}</h1>
            <p className="lead">{isPortuguese ? copy.investirIntro : copy.investIntro}</p>
            <div className="actions">
              <button className="button" onClick={consult}>{isPortuguese ? "Agendar uma Conversa" : "Book a Consultation"}</button>
              <a className="button secondary" lang={isPortuguese ? "en" : "pt-BR"} data-no-translate href={isPortuguese ? "/invest?lang=en" : "/investir"}>{isPortuguese ? "English version" : "Versão em português"}</a>
            </div>
          </div>
        </section>
        {isPortuguese && <section className="section"><div className="container market-copy"><h2>Como funciona</h2><ol className="market-steps">{portugueseSteps.map(step => <li key={step}>{step}</li>)}</ol></div></section>}
        <section className="section">
          <div className="container">
            <div className="case-study">
              <h2>{isPortuguese ? "Como avaliar o retorno potencial" : copy.returnTitle}</h2>
              <p>{isPortuguese ? "O retorno potencial varia conforme o projeto. Ajudo você a avaliar os custos do terreno e da obra, o financiamento, a demanda local, os prazos e a receita estimada com revenda ou locação." : copy.returnBody}</p>
              <InvestmentReturnChart />
              <p className="market-risk">{isPortuguese ? copy.investirRisk : copy.risk}</p>
            </div>
          </div>
        </section>
        {isPortuguese ? <section className="section florida-services"><div className="container market-copy">
          <h2>Para quem é</h2>
          <p>Para investidores que querem diversificar o patrimônio em dólar, famílias que planejam morar na Flórida e grupos que desejam avaliar um projeto em conjunto.</p>
          <h2>Perguntas frequentes</h2>
          {faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          <button className="button dark" onClick={consult}>Agendar uma Conversa</button>
        </div></section> : <>
          <section className="section florida-services"><div className="container market-copy"><h2>How I help investors</h2><ul className="market-steps">{copy.investServices.map(service => <li key={service}>{service}</li>)}</ul></div></section>
          <section className="section" id="new-construction"><div className="container market-copy">
            <h2>{copy.buildTitle}</h2><p>{copy.buildIntro}</p>
            <h3>The process I guide you through</h3>
            <ol className="market-steps">{copy.buildSteps.map(step => <li key={step}>{step}</li>)}</ol>
            <p>{copy.buildEnd}</p>
            <button className="button dark" onClick={consult}>Talk to Amanda About Building New</button>
          </div></section>
        </>}
      </>}
    </main>
    <PublicFooter content={content} portuguese={isPortuguese} />
    <LeadForm open={open} consultation destination="Florida" onClose={() => setOpen(false)} />
  </></Localized>;
}
