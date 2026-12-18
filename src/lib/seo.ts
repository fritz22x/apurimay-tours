import type { Metadata } from "next";
import { companyInfo } from "@/src/data/company";

const DEFAULT_SITE_URL = "https://apurimay.vip";

export function getSiteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL;
  return value.replace(/\/$/, "");
}

export function absoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${getSiteUrl()}${encodeURI(normalizedPath)}`;
}

type PageSeo = {
  /** Sin el nombre de la marca: se agrega solo. Máximo 43 caracteres. */
  title: string;
  /** Máximo 155 caracteres. */
  description: string;
  path: string;
  /** Imagen de 1200x630 para compartir en WhatsApp, Facebook, etc. */
  image?: string;
  imageAlt?: string;
};

export function pageMetadata({ title, description, path, image = "/og-image.jpg", imageAlt = "ApuRimay Tours en Apurímac" }: PageSeo): Metadata {
  const fullTitle = `${title} | ${companyInfo.name}`;
  const url = absoluteUrl(image);
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle, description, url: path, siteName: companyInfo.name, locale: "es_PE", type: "website",
      images: [{ url, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [url] },
  };
}

export const organizationId = absoluteUrl("/#organizacion");

const phone = (digits: string) => `+${digits}`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TravelAgency",
        "@id": organizationId,
        name: companyInfo.name,
        legalName: companyInfo.legalName,
        taxID: companyInfo.ruc,
        url: absoluteUrl("/"),
        logo: absoluteUrl("/favicon-192.png"),
        image: absoluteUrl("/og-image.jpg"),
        telephone: phone(companyInfo.whatsappPrimary),
        address: { "@type": "PostalAddress", addressLocality: "Abancay", addressRegion: "Apurímac", addressCountry: "PE" },
        areaServed: [
          { "@type": "City", name: "Abancay" },
          { "@type": "AdministrativeArea", name: "Apurímac" },
        ],
        contactPoint: {
          "@type": "ContactPoint", contactType: "reservas", telephone: phone(companyInfo.whatsappPrimary), availableLanguage: "es", areaServed: "PE",
        },
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#web"),
        name: companyInfo.name,
        url: absoluteUrl("/"),
        inLanguage: "es-PE",
        publisher: { "@id": organizationId },
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Inicio", path: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem", position: index + 1, name: item.name, item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
