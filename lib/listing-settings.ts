import {prisma} from './prisma';
import {hasDatabase} from './database';
import {emptyListings,zillowListingUrl,type ListingSettings} from './listing-tour';
export const listingKey='homepage-listing-tours';
const ashmonteListingPage = "https://www.zillow.com/homedetails/3304-Ashmonte-Dr-Land-O-Lakes-FL-34638/55805130_zpid/";
const ashmonteListingPhoto = "https://photos.zillowstatic.com/fp/57a6dc0406a3c09d9284d78c031a2eaf-cc_ft_1536.jpg";

export async function getListingSettings(){
 const row=hasDatabase()?await prisma.siteContent.findUnique({where:{id:listingKey}}):null;
 const settings = row ? row.content as unknown as ListingSettings : emptyListings;
 // Supply the owner-confirmed launch values once for the existing listing.
 // Saved admin settings take precedence, including an explicit inactive status.
 const tours = settings.tours.map(tour => {
  if (zillowListingUrl(tour.zillowUrl) !== ashmonteListingPage || tour.activeForSale !== undefined) return tour;
  return { ...tour, title: tour.title === "Land O' Lakes, FL" ? "3304 Ashmonte Drive, Land O' Lakes, FL" : tour.title, activeForSale: true, photoUrl: tour.photoUrl || ashmonteListingPhoto };
 });
 return {settings:{...settings,tours},revision:row?.updatedAt.toISOString()||''};
}
