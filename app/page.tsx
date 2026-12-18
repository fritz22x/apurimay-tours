import type { Metadata } from "next";
import { HomeHeroCarousel } from "@/src/components/HomeHeroCarousel";
import Link from "next/link";
import Image from "next/image";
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
        <div className="button-row"><Link href="/tours" className="button-primary">Explorar tours <span aria-hidden="true">↗</span></Link><a href={whatsappLink} target="_blank" rel="noreferrer" className="wa-btn">Consultar por WhatsApp</a></div>
      </div>
    </section>
    <section className="section-wrap home-tours">
      <div className="section-heading"><div><p className="eyebrow">ENCUENTRA TU PRÓXIMA RUTA</p><h2>Tu próxima aventura<br />empieza aquí.</h2></div><div><p>Descubre nuestros tours en Apurímac, revisa sus itinerarios y consulta la modalidad que mejor se adapta a tu viaje.</p><Link href="/tours" className="text-link">Ver todos los tours <span aria-hidden="true">↗</span></Link></div></div>
      <div className="featured-grid">{featuredTours.map(tour => <TourCard key={tour.slug} tour={tour} />)}</div>
    </section>
    <section className="section-wrap mt-12 sm:mt-16"><div className="relative overflow-hidden rounded-[28px] border border-[#F5C518]/50 bg-[radial-gradient(ellipse_at_right,#2a2208_0%,#0d0d0d_60%)] p-7 text-white shadow-[0_0_50px_rgba(245,197,24,0.15)] sm:p-10"><div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr_auto]"><Image src="/taxi/logo-privado-vip.webp" alt="Logo Taxi Privado VIP" width={480} height={480} className="mx-auto h-auto w-36 drop-shadow-[0_0_25px_rgba(245,197,24,0.4)] sm:w-44" /><div className="max-w-2xl"><p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#F5C518]">Nuevo servicio · 24 horas</p><h2 className="mt-2 text-[2rem] font-extrabold leading-[1.05] sm:text-[2.4rem]">Taxi Privado <span className="bg-[linear-gradient(135deg,#FFE27A_0%,#F5C518_50%,#D9A520_100%)] bg-clip-text text-transparent">VIP</span> en Apurímac</h2><p className="mt-3 text-[16px] leading-7 text-white/75">Traslados en Abancay y viajes a Andahuaylas, Chincheros, Cusco, Pampachiri, Antabamba, Cotabambas y aeropuertos, en vehículos para 4, 6 y 15 pasajeros.</p></div><div className="flex flex-wrap gap-3 md:flex-col"><Link href="/taxi-vip" className="inline-flex items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,#FFE27A_0%,#F5C518_45%,#C9971C_100%)] px-5 py-3 text-[15px] font-bold text-black transition-opacity hover:opacity-90">Conoce el Taxi VIP ↗</Link><a href={buildWhatsAppLink("Hola, quiero solicitar un Taxi Privado VIP.", companyInfo.taxiWhatsapp)} target="_blank" rel="noreferrer" className="wa-btn">Pedir por WhatsApp</a></div></div></div></section>
    <section className="section-wrap mt-12 sm:mt-16"><div className="grid items-center gap-6 rounded-[28px] border border-[#d3cdc2] bg-[#fbfaf7] p-7 shadow-[0_18px_40px_rgba(58,47,31,0.08)] sm:p-10 md:grid-cols-[1fr_auto]"><div className="max-w-2xl"><p className="eyebrow">HOSPEDAJE EN APURÍMAC</p><h2 className="text-[2rem] font-bold leading-[1.05] text-[#123d5b] sm:text-[2.4rem]">¿Necesitas hotel?</h2><p className="mt-3 text-[16px] leading-7 text-[#536d80]">Te ayudamos a encontrar hospedaje en Abancay, Andahuaylas y alrededores, y lo coordinamos junto con tus tours y tu Taxi VIP.</p></div><div className="flex flex-wrap gap-3 md:flex-col"><Link href="/hoteles" className="button-primary">Ver hoteles ↗</Link><a href={buildWhatsAppLink("Hola, quiero información sobre hoteles en Apurímac.")} target="_blank" rel="noreferrer" className="wa-btn">Consultar por WhatsApp</a></div></div></section>
    <section className="section-wrap about-strip"><p className="eyebrow">DESDE ABANCAY, PARA TU VIAJE</p><h2>Conecta con lo mejor de Apurímac.</h2><p>De Pampachiri a Saywite, de las lagunas a los paisajes del Ampay: explora nuestras rutas y coordina los detalles de tu salida con atención directa.</p><Link href="/sobre-nosotros" className="text-link">Conoce ApuRimay Tours ↗</Link></section>
    <section className="section-wrap contact-panel" id="consulta"><div><p className="eyebrow">CONVERSEMOS</p><h2>Planifiquemos<br />tu viaje.</h2><p>Cuéntanos qué lugar quieres conocer y cuándo te gustaría viajar. Te ayudamos a consultar disponibilidad y precios.</p><a className="wa-btn mt-3" href={whatsappLink} target="_blank" rel="noreferrer">Prefiero escribir por WhatsApp</a><span className="mountain-decoration" aria-hidden="true">⌁</span></div><ContactForm /></section>
  </main>;
}
