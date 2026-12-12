"use client";

import { useSiteLanguage } from "./SiteLanguage";

const landCost = 70_000;
const constructionCost = 395_000;
const projectedResale = 615_000;
const totalCost = landCost + constructionCost;
const projectedGrossProfit = projectedResale - totalCost;
const projectedGrossReturn = projectedGrossProfit / totalCost;

export function InvestmentReturnChart() {
  const { locale, t } = useSiteLanguage();
  const numberLocale = { en: "en-US", es: "es-ES", pt: "pt-BR" }[locale];
  const currency = new Intl.NumberFormat(numberLocale, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  const money = (amount: number) => currency.format(amount);
  const percent = new Intl.NumberFormat(numberLocale, {
    style: "percent",
    maximumFractionDigits: 1,
  }).format(projectedGrossReturn);
  const landWidth = landCost / projectedResale * 100;
  const constructionWidth = constructionCost / projectedResale * 100;
  const grossWidth = projectedGrossProfit / projectedResale * 100;

  return (
    <figure className="return-chart">
      <figcaption className="return-chart-heading">
        <h3>{t("Florida New Construction Example")}</h3>
        <p>{t("Illustrative projection in US dollars")}</p>
      </figcaption>
      <div className="return-chart-row">
        <div className="return-chart-label"><span>{t("Land + construction cost")}</span><strong>{money(totalCost)}</strong></div>
        <div className="return-chart-track" aria-hidden="true">
          <span className="return-chart-land" style={{width: `${landWidth}%`}} />
          <span className="return-chart-build" style={{width: `${constructionWidth}%`}} />
        </div>
      </div>
      <div className="return-chart-row">
        <div className="return-chart-label"><span>{t("Projected resale price")}</span><strong>{money(projectedResale)}</strong></div>
        <div className="return-chart-track" aria-hidden="true">
          <span className="return-chart-land" style={{width: `${landWidth}%`}} />
          <span className="return-chart-build" style={{width: `${constructionWidth}%`}} />
          <span className="return-chart-gross" style={{width: `${grossWidth}%`}} />
        </div>
      </div>
      <dl className="return-chart-breakdown">
        <div><dt><span className="return-chart-land" aria-hidden="true" />{t("Land cost")}</dt><dd>{money(landCost)}</dd></div>
        <div><dt><span className="return-chart-build" aria-hidden="true" />{t("Construction cost")}</dt><dd>{money(constructionCost)}</dd></div>
        <div><dt><span className="return-chart-gross" aria-hidden="true" />{t("Projected gross profit")}</dt><dd>{money(projectedGrossProfit)}</dd></div>
      </dl>
      <div className="return-chart-result">
        <strong>{percent}</strong>
        <div>
          <span>{t("Projected gross return on land and construction costs")}</span>
          <span className="return-chart-formula">{money(projectedGrossProfit)} ÷ {money(totalCost)}</span>
        </div>
      </div>
      <p className="return-chart-note">{t("This projection excludes financing, holding costs, taxes, and selling expenses.")}</p>
    </figure>
  );
}
