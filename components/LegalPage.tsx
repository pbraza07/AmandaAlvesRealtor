"use client";
import { Localized } from "@/components/SiteLanguage";
import Link from "next/link";
export function LegalPage({title,children}:{title:string;children:React.ReactNode}){return <Localized><><header className="nav"><div className="container nav-inner"><div className="brand-lockup"><Link className="brand" href="/">Amanda Alves <small>Realtor®</small></Link><img className="nav-brokerage-logo" src="/images/wra-bronze.webp" alt="WRA Business & Real Estate"/></div><Link className="button outline" href="/">Back home</Link></div></header><main id="main" className="container legal-page"><h1>{title}</h1>{children}</main></></Localized>}
