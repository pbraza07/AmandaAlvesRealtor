"use client";

import { useState } from "react";
import type { SiteContentData } from "@/lib/content";
import { copy } from "@/lib/redesign-copy";
import { LeadForm } from "./LeadForm";
import { Nav } from "./Nav";
import { PublicFooter } from "./PublicFooter";
import { Localized, useSiteLanguage } from "./SiteLanguage";
import { TampaBayIntro } from "./TampaBayIntro";

const ocala = {
  land: 70000,
  construction: 395000,
  estimatedResale: 615000,
  months: "8–9",
  bedrooms: 4,
  bathrooms: 3,
  squareFeet: 2550,
  acres: 1.14,
  builder: "4U Homes",
};

const portugueseSteps = [
  "Conversa. Entendemos seus objetivos, seu orçamento e seu prazo para definir o tipo de projeto que faz sentido.",
  "Terreno. Avaliamos acesso, infraestrutura, drenagem e o que as regras locais permitem construir.",
  "Construção. Escolhemos a construtora e a planta e acompanhamos os custos e as etapas da obra.",
  "Venda ou locação. Avaliamos os números para decidir se vale vender, manter o imóvel alugado ou usá-lo como moradia.",
];

const faqs = [
  ["Posso iniciar o processo morando no Brasil?", "Sim. A conversa inicial, a seleção de terrenos e o acompanhamento do projeto podem começar à distância. Antes de fechar a compra, reúna-se com os profissionais responsáveis pelas etapas jurídicas, fiscais e financeiras do seu caso."],
  ["Como Amanda acompanha o projeto na Flórida?", "Amanda ajuda a avaliar terrenos, conectar você a profissionais locais e acompanhar os principais marcos do projeto, com fotos e atualizações quando disponíveis."],
  ["Quanto tempo leva? Quais são os riscos?", "O prazo depende da análise do terreno, das licenças, da construção e do mercado. Custos e valores de venda podem variar. Os 8 a 9 meses são uma estimativa para o exemplo de Ocala."],
];

const guide = (id: string, locale: string) => `/lifestyle/florida?place=${id}&researched=1&lang=${locale}#city-guide-${id}`;

function OcalaFigures({ portuguese }: { portuguese: boolean }) {
  const { locale } = useSiteLanguage();
  const number = new Intl.NumberFormat(portuguese ? "pt-BR" : locale);
  const money = (value: number) => `US$ ${number.format(value)}`;
  const figures = [
    [portuguese ? "Terreno" : "Land", money(ocala.land)],
    [portuguese ? "Construção" : "Construction", money(ocala.construction)],
    [portuguese ? "Total de terreno e construção" : "Land and construction total", money(ocala.land + ocala.construction)],
    [portuguese ? "Revenda estimada" : "Estimated resale", money(ocala.estimatedResale)],
  ];
  return <Localized><div className="case-study">
    <h2>{portuguese ? "O projeto de Ocala" : "My Ocala build — the real numbers"}</h2>
    <dl className="ocala-figures">{figures.map(([label, value]) =>
      <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
    )}</dl>
    <p>{portuguese ? "Prazo estimado de revenda" : "Estimated resale timeline"} <strong>{ocala.months} {portuguese ? "meses" : "months"}</strong></p>
    <p>{portuguese ? "Casa estilo farmhouse" : "Farmhouse-style home"} · {ocala.bedrooms} {portuguese ? "quartos" : "bedrooms"} · {ocala.bathrooms} {portuguese ? "banheiros" : "bathrooms"} · {number.format(ocala.squareFeet)} sq ft · {number.format(ocala.acres)} acres · Rolling Hills, Ocala</p>
    <p>{portuguese ? "Construtora parceira" : "Builder partner"} <strong>{ocala.builder}</strong></p>
    <figure className="ocala-project-photo">
      <img src="/images/projects/ocala-project-cover.webp" alt={portuguese ? "Amanda Alves no canteiro de obras em Ocala" : "Amanda Alves at the Ocala construction site"} width="640" height="1136" loading="lazy" />
      <figcaption>{portuguese ? "Registro da obra em Ocala, publicado por Amanda." : "Construction-site photo from Amanda’s Ocala project update."}</figcaption>
    </figure>
    <a className="button outline" href="https://www.instagram.com/reel/Df8IGrABTKb/" target="_blank" rel="noopener noreferrer">{portuguese ? "Veja o projeto no Instagram" : "See the project on Instagram"}</a>
  </div></Localized>;
}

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
            <OcalaFigures portuguese={isPortuguese} />
            <p className="market-risk">{isPortuguese ? copy.investirRisk : copy.risk}</p>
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
