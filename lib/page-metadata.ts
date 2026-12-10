import type { Metadata } from "next";
import { cookies } from "next/headers";
import { getContent } from "./content";
import { translate, validLocale } from "./i18n/core";

export async function pageMetadata(title: string, description: string, path: string): Promise<Metadata> {
  const [cookieStore, content] = await Promise.all([cookies(), getContent()]);
  const locale = validLocale(cookieStore.get("amanda-language")?.value);
  title = translate(title, locale);
  description = translate(description, locale);
  return {
    title, description,
    alternates: {
      canonical: path,
      ...(["/invest", "/investir"].includes(path) ? { languages: { en: "/invest", "pt-BR": "/investir" } } : {}),
    },
    openGraph: { title, description, url: path, images: content.socialImageUrl ? [content.socialImageUrl] : [] },
  };
}
