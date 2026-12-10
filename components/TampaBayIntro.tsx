import { copy } from "@/lib/redesign-copy";
import { Localized } from "./SiteLanguage";

export function TampaBayIntro({ onConsult, hub = false }: { onConsult: () => void; hub?: boolean }) {
  return <Localized><section className="section" aria-labelledby="tampa-bay-heading">
    <div className="container section-head">
      {hub ? <h1 id="tampa-bay-heading">{copy.marketTitle}</h1> : <h2 id="tampa-bay-heading">{copy.marketTitle}</h2>}
      <p className="lead">{copy.marketLead}</p>
      <p>{copy.marketBody}</p>
      <h3>Areas I serve</h3>
      <p>{copy.areas}</p>
      <div className="actions">
        <a className="button dark" href={hub ? "#city-guides" : "/tampa-bay#city-guides"}>Explore the Tampa Bay city guides</a>
        <button className="button outline" onClick={onConsult}>Talk to Amanda about your move</button>
      </div>
    </div>
  </section></Localized>;
}
