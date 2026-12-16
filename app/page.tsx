import type { Metadata } from "next";
import { HomeHeroCarousel } from "@/src/components/HomeHeroCarousel";
import Link from "next/link";
import { companyInfo } from "@/src/data/company";
import { tours } from "@/src/data/tours";
import { absoluteUrl } from "@/src/lib/seo";
import { ContactForm } from "@/src/components/ContactForm";
import { TourCard } from "@/src/components/tours/TourCard";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";

const featuredTours = tours.slice(0, 3);
const homeDescription =
  "Reserva tours en Apurímac desde Abancay: Saywite, Cconoc, Pampachiri, Casa de los Pitufos y rutas naturales con atención directa por WhatsApp.";
const homeImage = absoluteUrl(
  "/og-image.jpg"
);

export const metadata: Metadata = {
  title: {
    absolute: "ApuRimay Tours | Tours en Apurímac desde Abancay",
  },
  description: homeDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "ApuRimay Tours | Tours en Apurímac desde Abancay",
    description: homeDescription,
    url: "/",
    siteName: "ApuRimay Tours",
    locale: "es_PE",
    type: "website",
    images: [
      {
        url: homeImage,
        width: 1200,
        height: 630,
        alt: "Tours en Apurímac con ApuRimay Tours",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ApuRimay Tours | Tours en Apurímac desde Abancay",
    description: homeDescription,
    images: [homeImage],
  },
};

export default function HomePage() {
  const whatsappLink = buildWhatsAppLink("Hola, quiero información sobre los tours de Apurimay Tours.");
  const structuredData = {
    "@context": "https://schema.org", "@type": "TravelAgency",
    name: companyInfo.name, legalName: companyInfo.legalName, url: absoluteUrl("/"),
    image: homeImage, email: companyInfo.email, telephone: companyInfo.salesPhones[0],
    address: { "@type": "PostalAddress", addressLocality: "Abancay", addressRegion: "Apurímac", addressCountry: "PE" },
    areaServed: ["Abancay", "Apurímac", "Perú"],
  };
  return <main className="home-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <section className="section-wrap home-hero">
      <HomeHeroCarousel />
      <div className="hero-shade" />
      <div className="hero-copy">
        <p className="eyebrow">ABANCAY · APURÍMAC · PERÚ</p>
        <h1>Descubre Apurímac,<br /><span>vive su esencia.</span></h1>
        <p className="hero-description">Paisajes que sorprenden, cultura que conecta y rutas para recordar. Encuentra tu próxima experiencia con ApuRimay Tours.</p>
        <div className="button-row"><Link href="/tours" className="button-primary">Explorar tours <span aria-hidden="true">↗</span></Link><a href={whatsappLink} target="_blank" rel="noreferrer" className="button-outline-light">Consultar por WhatsApp</a></div>
      </div>
    </section>
    <section className="section-wrap home-tours">
      <div className="section-heading"><div><p className="eyebrow">ENCUENTRA TU PRÓXIMA RUTA</p><h2>Tu próxima aventura<br />empieza aquí.</h2></div><div><p>Descubre nuestros tours en Apurímac, revisa sus itinerarios y consulta la modalidad que mejor se adapta a tu viaje.</p><Link href="/tours" className="text-link">Ver todos los tours <span aria-hidden="true">↗</span></Link></div></div>
      <div className="featured-grid">{featuredTours.map(tour => <TourCard key={tour.slug} tour={tour} />)}</div>
    </section>
    <section className="section-wrap about-strip"><p className="eyebrow">DESDE ABANCAY, PARA TU VIAJE</p><h2>Conecta con lo mejor de Apurímac.</h2><p>De Pampachiri a Saywite, de las lagunas a los paisajes del Ampay: explora nuestras rutas y coordina los detalles de tu salida con atención directa.</p><Link href="/sobre-nosotros" className="text-link">Conoce ApuRimay Tours ↗</Link></section>
    <section className="section-wrap contact-panel" id="consulta"><div><p className="eyebrow">CONVERSEMOS</p><h2>Planifiquemos<br />tu viaje.</h2><p>Cuéntanos qué lugar quieres conocer y cuándo te gustaría viajar. Te ayudamos a consultar disponibilidad y precios.</p><a className="text-link" href={whatsappLink} target="_blank" rel="noreferrer">Prefiero escribir por WhatsApp ↗</a><span className="mountain-decoration" aria-hidden="true">⌁</span></div><ContactForm /></section>
  </main>;
}
