import { copy } from "@/lib/redesign-copy";
import { cookies } from "next/headers";
import { translate,validLocale } from "@/lib/i18n/core";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LifestylePage } from "@/components/LifestylePage";
import { getContent } from "@/lib/content";
import { destinations } from "@/lib/lifestyle";
export const revalidate=60;
export function generateStaticParams(){return destinations.map(d=>({destination:d.slug}))}
export async function generateMetadata({params}:{params:Promise<{destination:string}>}):Promise<Metadata>{const {destination}=await params;const d=destinations.find(d=>d.slug===destination);const locale=validLocale((await cookies()).get("amanda-language")?.value);const t=(text:string)=>translate(text,locale);if(!d)return {};const description=d.slug==="florida"?d.description:{"spain":copy.spain,"portugal":copy.portugal,"costa-rica":copy.costaRica}[d.slug];const title=d.slug==="florida"?`${d.name} Lifestyle Real Estate | Amanda Alves`:`${d.name} Real Estate Opportunities | Amanda Alves`;return {title:t(title),description:t(description),openGraph:{title:t(title),description:t(description),images:[d.image]}}}
export default async function Page({params}:{params:Promise<{destination:string}>}){const {destination}=await params;const d=destinations.find(d=>d.slug===destination);if(!d)notFound();return <LifestylePage content={await getContent()} destination={d}/>}
