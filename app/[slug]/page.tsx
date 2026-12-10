import { permanentRedirect } from "next/navigation";
import { notFound } from "next/navigation";
import { CampaignLanding, type CampaignSlug } from "@/components/CampaignLanding";
import { getListingSettings } from "@/lib/listing-settings";
import { emptyListings, listingPhotoUrl } from "@/lib/listing-tour";
import { pageMetadata } from "@/lib/page-metadata";
import { getContent } from "@/lib/content";

// Must be server-owned: importing runtime values from a "use client" module
// into generateStaticParams is unsupported by the Next.js server build.
const campaignSlugs = ["sell", "buy", "acreage", "home-value", "openhouse"] as const;
export const revalidate = 60;
export function generateStaticParams() {
  return campaignSlugs.map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return slug === "sell" ? pageMetadata("Sell a Home in Tampa Bay | Amanda Alves, Realtor®", "Get a Tampa Bay home value review and a personalized plan for pricing, preparing, marketing and selling your home or land.", "/sell") : {};
}
export default async function CampaignPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug==="acreage") permanentRedirect("/lifestyle/florida");
  if (!campaignSlugs.some((candidate) => candidate === slug)) notFound();
  const content = await getContent();
  const { settings } = slug === "sell" ? await getListingSettings().catch(() => ({ settings: emptyListings })) : { settings: emptyListings };
  const currentListing = settings.enabled ? settings.tours.find(tour => tour.activeForSale === true && listingPhotoUrl(tour.photoUrl)) : undefined;
  return <CampaignLanding slug={slug as CampaignSlug} content={content} currentListing={currentListing} />;
}
