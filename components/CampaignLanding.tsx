"use client";
import { Localized } from "@/components/SiteLanguage";

import { copy } from "@/lib/redesign-copy";
import { PublicFooter } from "./PublicFooter";
import { zillowListingUrl, type ListingTour } from "@/lib/listing-tour";
import { useState } from "react";
import { LeadForm } from "@/components/LeadForm";
import type { SiteContentData } from "@/lib/content";

const campaigns={
 sell:{eyebrow:"A more thoughtful way to sell",title:"Your home deserves a strategy, not just a sign in the yard.",intro:"Understand your home's potential, explore the timing that works for you, and find the right selling approach.",points:["Personalized pricing and preparation guidance","A strategy shaped around your timing and priorities","Clear next steps without unnecessary pressure"],cta:"Explore My Selling Options",type:"SELLER" as const},
 buy:{eyebrow:"Find a place that feels right",title:"A home that fits the life you're building.",intro:"Tell me what matters most and I'll help you navigate your next home search with local insight and personal attention.",points:["Neighborhood and lifestyle guidance","Search criteria tailored to your needs","A clear plan from first conversation to closing"],cta:"Find My Next Home",type:"BUYER" as const},
 acreage:{eyebrow:"More space, more possibility",title:"Find more room to live north of Tampa.",intro:"From acreage and farmhouse-style homes to privacy and outdoor living, explore a lifestyle with room to grow.",points:["Explore homesites and acreage options","Understand wells, septic, zoning, and property considerations","Compare communities and everyday lifestyle needs"],cta:"Let's Find More Space",type:"BUYER" as const},
 "home-value":{eyebrow:"Know your options",title:"What could your home sell for today?",intro:"Get a personalized conversation about pricing, preparation, and market positioning—not an instant, one-size-fits-all estimate.",points:["Thoughtful review of your property's details","Pricing strategy based on relevant comparable sales","Discuss the best timeline and next steps"],cta:"Request My Home Review",type:"SELLER" as const},
 openhouse:{eyebrow:"Welcome home",title:"Love what you've seen? Let's explore what comes next.",intro:"Ask me about this home, comparable properties, or the neighborhoods that best fit your goals.",points:["Get answers to property questions","Discover other homes aligned with your needs","Talk through your buying timeline"],cta:"Get Property Information",type:"BUYER" as const}
};
export type CampaignSlug=keyof typeof campaigns;
export const campaignSlugs=Object.keys(campaigns) as CampaignSlug[];
export function CampaignLanding({slug,content,currentListing}:{slug:CampaignSlug;content:SiteContentData;currentListing?:ListingTour}){
 const campaign=campaigns[slug];const [open,setOpen]=useState(false);
 const [consultation,setConsultation]=useState(false);
 const seller=slug==="sell";
 const book=()=>{setConsultation(true);setOpen(true)};
 return <Localized><><header className="nav"><div className="container nav-inner"><div className="brand-lockup"><a className="brand" href="/">Amanda Alves <small>Realtor®</small></a><img className="nav-brokerage-logo" src="/images/wra-bronze.webp" alt="WRA Business & Real Estate"/></div><a className="button outline" href="/">Main website</a></div></header>
 <main id="main"><section className="hero"><div className="container hero-grid"><div className="hero-copy"><span className="eyebrow" style={{color:"#dac18f"}}>{campaign.eyebrow}</span><h1>{seller?copy.sellTitle:campaign.title}</h1><p className="lead">{seller?copy.sellBody:campaign.intro}</p><div className="actions"><button className="button" onClick={()=>setOpen(true)}>{campaign.cta}</button></div><p className="micro">Personal guidance · Local insight · No obligation</p></div><div className="portrait">{content.profileImageUrl&&<img src={content.profileImageUrl} alt="Amanda Alves, Florida real estate professional"/>}</div></div></section>
 {seller?<section className="section"><div className="container market-copy"><h2>How I help sellers</h2><ol className="market-steps">{copy.sellerSteps.map(step=><li key={step}>{step}</li>)}</ol><p>Thinking of selling? Start with what your home is worth today.</p><div className="actions"><a className="button dark" href="/home-value">Get a Home Value Review</a><button className="button outline" onClick={book}>Book a Consultation</button></div></div></section>:<section className="section"><div className="container"><div className="section-head center"><span className="eyebrow">How I can help</span><h2>Your next step, made simpler.</h2></div><div className="specialty-grid">{campaign.points.map((point,i)=><article key={point} className="special-card"><span aria-hidden>{String(i+1).padStart(2,"0")}</span><h3>{point}</h3></article>)}</div><div className="actions" style={{justifyContent:"center",marginTop:"2rem"}}><button className="button dark" onClick={()=>setOpen(true)}>{campaign.cta}</button></div></div></section>}
 {seller&&currentListing&&<section className="section florida-services"><div className="container current-listing-strip"><img src={currentListing.photoUrl} alt={currentListing.title} loading="lazy"/><div><h2>Current Listing</h2><p>{currentListing.title}</p><a className="button outline" href={zillowListingUrl(currentListing.zillowUrl)||currentListing.url}>View the listing</a></div></div></section>}
 <section className="section contact"><div className="container"><div className="contact-card"><div><span className="eyebrow">Meet Amanda</span><h2>A personal approach to your next move.</h2><p>{content.aboutBio}</p><p>{content.serviceAreas}</p></div><div className="contact-actions"><button className="button dark" onClick={()=>setOpen(true)}>{campaign.cta}</button><a className="button outline" href={content.phone.startsWith("[")?"#":`tel:${content.phone.replace(/[^+\d]/g,"")}`}>Call Amanda</a></div></div></div></section></main>
 <PublicFooter content={content}/>
 <LeadForm open={open} type={campaign.type} consultation={consultation} onClose={()=>{setOpen(false);setConsultation(false)}}/></></Localized>;
}