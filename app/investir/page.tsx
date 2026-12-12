import { MarketPage } from "@/components/MarketPage";
import { getContent } from "@/lib/content";
import { copy } from "@/lib/redesign-copy";
import { pageMetadata } from "@/lib/page-metadata";

export const generateMetadata = () => pageMetadata(copy.investirTitle, "Veja como Amanda Alves ajuda brasileiros a avaliar terrenos e oportunidades de investimento em construção nova na Flórida.", "/investir");

export default async function Page() {
  return <MarketPage content={await getContent()} page="investir" />;
}
