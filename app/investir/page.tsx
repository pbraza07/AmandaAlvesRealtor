import { MarketPage } from "@/components/MarketPage";
import { getContent } from "@/lib/content";
import { copy } from "@/lib/redesign-copy";
import { pageMetadata } from "@/lib/page-metadata";

export const generateMetadata = () => pageMetadata(copy.investirTitle, "Conheça o projeto de Ocala e veja como Amanda Alves ajuda brasileiros a avaliar terrenos, construir e investir em imóveis na Flórida.", "/investir");

export default async function Page() {
  return <MarketPage content={await getContent()} page="investir" />;
}
