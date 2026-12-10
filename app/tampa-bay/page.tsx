import { MarketPage } from "@/components/MarketPage";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/page-metadata";

export const generateMetadata = () => pageMetadata("Tampa Bay Real Estate | Homes, Land & Investing | Amanda Alves", "Buy, sell, or build in Tampa Bay with Amanda Alves. Explore Land O’ Lakes, Wesley Chapel, Tampa, Dade City and nearby communities.", "/tampa-bay");

export default async function Page() {
  return <MarketPage content={await getContent()} page="tampa-bay" />;
}
