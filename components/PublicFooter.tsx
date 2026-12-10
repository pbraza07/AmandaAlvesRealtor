import type { SiteContentData } from "@/lib/content";
import { copy } from "@/lib/redesign-copy";
import { Localized } from "./SiteLanguage";

type FooterContent = Pick<SiteContentData, "brokerageName" | "licenseNumber" | "email" | "phone" | "disclosureText">;

export function PublicFooter({ content, portuguese = false }: { content: FooterContent; portuguese?: boolean }) {
  const phone = content.phone.replace(/[^+\d]/g, "");
  return <Localized><footer className="footer" data-no-translate={portuguese || undefined}>
    <div className="container">
      <div className="footer-brand-lockup">
        <h3>Amanda Alves, Realtor®</h3>
        <img className="footer-brokerage-logo" src="/images/wra-gold.webp" alt="WRA Business & Real Estate" width="118" height="63" />
      </div>
      <p>{portuguese ? "Compra e venda em Tampa Bay · Investimento e construção nova · Oportunidades imobiliárias internacionais" : copy.footer}</p>
      <p>{content.brokerageName} · {portuguese ? "Licença na Flórida" : "Florida license"} {content.licenseNumber}</p>
      <p>{phone && <><a href={`tel:${phone}`}>{content.phone}</a> · </>}<a href={`mailto:${content.email}`}>{content.email}</a></p>
      <p>{portuguese ? "Atendimento imobiliário na Flórida. Para imóveis no exterior, ajudo você a encontrar profissionais locais." : copy.internationalDisclosure}</p>
      <p><a href="/">{portuguese ? "Início" : "Home"}</a> · <a href="/bio">{portuguese ? "Sobre Amanda" : "Meet Amanda"}</a> · <a href="/privacy">{portuguese ? "Privacidade" : "Privacy"}</a> · <a href="/terms">{portuguese ? "Termos" : "Terms"}</a> · <a href="/accessibility">{portuguese ? "Acessibilidade" : "Accessibility"}</a></p>
      <p className="legal-note">{portuguese ? "Corretora licenciada na Flórida. Igualdade de oportunidades de moradia." : content.disclosureText}</p>
    </div>
  </footer></Localized>;
}
