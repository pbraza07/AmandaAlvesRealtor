import { MarketPage } from "@/components/MarketPage";
import { getContent } from "@/lib/content";
import { copy } from "@/lib/redesign-copy";
import { pageMetadata } from "@/lib/page-metadata";

export const generateMetadata = () => pageMetadata(copy.investTitle, "Explore Florida real estate investing, land evaluation and new construction with Amanda Alves. Learn how to evaluate build-to-sell and rental opportunities across Florida.", "/invest");

export default async function Page() {
  return <MarketPage content={await getContent()} page="invest" />;
}
