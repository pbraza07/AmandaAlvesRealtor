import { copy } from "@/lib/redesign-copy";
import { pageMetadata } from "@/lib/page-metadata";
export const generateMetadata = () => pageMetadata(copy.homeTitle, copy.homeDescription, "/");
import { LifestylePage } from "@/components/LifestylePage";
import { getContent } from "@/lib/content";
import {getListingSettings} from '@/lib/listing-settings';
import {emptyListings} from '@/lib/listing-tour';
export const revalidate=60;

// Mirror the already-public tours in the isolated review, which has no production database.
const reviewTours = [
  {id:"ocala-review",title:"Property in Ocala, FL",description:"",url:"https://www.instagram.com/reel/Df8IGrABTKb/"},
  {id:"land-o-lakes-review",title:"Land O' Lakes, FL",description:"3304 Ashmonte Dr, Land O' Lakes, FL 34638",url:"https://www.instagram.com/reel/Df-I-c5xpf9/",zillowUrl:"https://www.zillow.com/homedetails/3304-Ashmonte-Dr-Land-O-Lakes-FL-34638/55805130_zpid/"},
];
export default async function Page(){
 const [content,{settings}]=await Promise.all([getContent(),getListingSettings().catch(()=>({settings:emptyListings}))]);
 const tours = settings.enabled ? settings.tours : process.env.SITE_REVIEW_PREVIEW === "true" ? reviewTours : [];
 return <LifestylePage content={content} tours={tours}/>;
}
