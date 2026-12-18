import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { companyInfo } from "@/src/data/company";
import { JsonLd } from "@/src/components/JsonLd";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd, organizationId, pageMetadata } from "@/src/lib/seo";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";

const description =
  "Taxi privado VIP 24 horas en Apurímac: Abancay, Andahuaylas, Chincheros, Cusco, Pampachiri, Antabamba, Cotabambas y aeropuertos de Cusco y Andahuaylas. Reserva por WhatsApp.";
// Imágenes recortadas del diseño guía del cliente (ilustrativas). Reemplazar por fotos reales de los vehículos cuando estén disponibles.
const heroImage = "/taxi/portada.webp";
const logo = "/taxi/logo-privado-vip.webp";

export const metadata = pageMetadata({
  title: "Taxi en Abancay a Cusco y aeropuertos 24 h",
  description:
    "Taxi privado en Abancay las 24 horas: viajes a Cusco, Andahuaylas y más provincias, y traslados al aeropuerto de Andahuaylas y Cusco. Pide por WhatsApp.",
  path: "/taxi-vip",
  image: "/og/taxi-vip.jpg",
  imageAlt: "Taxi Privado VIP en una carretera de montaña",
});

const taxiLink = (message: string) => buildWhatsAppLink(message, companyInfo.taxiWhatsapp);
const generalMessage = "Hola, quiero solicitar un Taxi Privado VIP.";

const icons: Record<string, ReactNode> = {
  reloj: <><circle cx="24" cy="24" r="18" /><path d="M24 13v11l7 6" /></>,
  conductor: <><path d="M14 14c0-4 5-7 10-7s10 3 10 7l-2 4H16l-2-4Z" /><path d="M17 18v4a7 7 0 0 0 14 0v-4M8 42v-5c0-4 4-6 10-7l6 5 6-5c6 1 10 3 10 7v5H8ZM24 35v7M22 12h4" /></>,
  cronometro: <><circle cx="24" cy="27" r="15" /><path d="M20 5h8M24 5v7M36 14l3-3M24 27l6-7" /></>,
  auto: <><path d="M9 22l4-10c.6-1.6 1.7-2 3-2h16c1.3 0 2.4.4 3 2l4 10M6 25c0-2 1.5-3 3-3h30c1.5 0 3 1 3 3v10H6V25ZM9 35v4h5v-4M34 35v4h5v-4M18 30h12" /><circle cx="12.5" cy="28.5" r="2" /><circle cx="35.5" cy="28.5" r="2" /></>,
  atencion: <><circle cx="24" cy="21" r="9" /><path d="M11 23v-3a13 13 0 0 1 26 0v3M11 18H9v8h4v-8h-2ZM37 18h2v8h-4v-8h2ZM37 26c0 4-4 6-9 6M10 43c1-6 6-8 14-8s13 2 14 8H10Z" /></>,
  maleta: <><rect x="6" y="14" width="36" height="27" rx="4" /><path d="M17 14V9c0-1.5 1-2 2-2h10c1 0 2 .5 2 2v5M14 14v27M34 14v27" /></>,
};

const benefits = [
  { icon: "reloj", title: "Atención 24 horas", text: "Te atendemos todos los días, de día o de noche, incluidos feriados." },
  { icon: "conductor", title: "Conductores locales", text: "Choferes con experiencia que conocen las rutas de Apurímac y Cusco." },
  { icon: "cronometro", title: "Puntualidad", text: "Te recogemos a la hora acordada, en tu casa, hotel o terminal." },
  { icon: "auto", title: "Viaje privado", text: "Solo tú y tus acompañantes en el vehículo, sin paradas de otros pasajeros." },
  { icon: "atencion", title: "Atención directa", text: "Coordina todo por WhatsApp con respuesta rápida, sin intermediarios." },
  { icon: "maleta", title: "Espacio para equipaje", text: "Elige el vehículo según tu grupo y tus maletas." },
];

const vehicles = [
  { image: "/taxi/auto.webp", capacity: "Hasta 4 pasajeros", name: "Auto", text: "Ideal para viajes personales, parejas o familias." },
  { image: "/taxi/camioneta.webp", capacity: "Hasta 6 pasajeros", name: "Camioneta", text: "Más espacio para familias y grupos con equipaje." },
  { image: "/taxi/van.webp", capacity: "Hasta 15 pasajeros", name: "Van", text: "Para grupos grandes, delegaciones y empresas." },
];

const routes = [
  { title: "Traslados en Abancay", text: "Movilidad dentro de la ciudad: terminal, hoteles, hospitales y más." },
  { title: "Abancay – Cusco", text: "Viaje privado entre Abancay y la ciudad del Cusco, en ambos sentidos." },
  { title: "Abancay – Andahuaylas", text: "Traslado directo a Andahuaylas y alrededores." },
  { title: "Abancay – Chincheros", text: "Viaje privado a la provincia de Chincheros." },
  { title: "Abancay – Pampachiri", text: "Traslado a Pampachiri, en la provincia de Andahuaylas." },
  { title: "Abancay – Antabamba", text: "Viaje privado a la provincia de Antabamba." },
  { title: "Abancay – Cotabambas", text: "Viaje privado a la provincia de Cotabambas." },
  { title: "Aeropuerto de Cusco", text: "Recojo o traslado al aeropuerto internacional del Cusco." },
  { title: "Aeropuerto de Andahuaylas", text: "Recojo o traslado al aeropuerto de Andahuaylas." },
];

const steps = [
  "Escríbenos por WhatsApp con origen, destino, fecha, hora y número de pasajeros.",
  "Te confirmamos el vehículo, la disponibilidad y los detalles del viaje.",
  "Te recogemos a la hora acordada y viajas cómodo hasta tu destino.",
];

const faqs = [
  { q: "¿En qué horario atienden?", a: "Atendemos las 24 horas, todos los días del año. Escríbenos por WhatsApp a cualquier hora." },
  { q: "¿Cómo puedo pagar?", a: "Aceptamos efectivo, Yape, Plin, transferencia bancaria y tarjeta." },
  { q: "¿Cuántas personas pueden viajar?", a: "Tenemos vehículos para 4, 6 y 15 pasajeros. Indícanos cuántos son y cuánto equipaje llevan para asignarte el adecuado." },
  { q: "¿Con cuánta anticipación debo reservar?", a: "Puedes pedir tu taxi en cualquier momento. Para viajes interprovinciales o al aeropuerto te recomendamos reservar con anticipación para asegurar tu vehículo." },
  { q: "¿Puedo hacer paradas en el camino?", a: "Sí. Al ser un servicio privado, puedes coordinar paradas para comer o descansar." },
];

const gold = "bg-[linear-gradient(135deg,#FFE27A_0%,#F5C518_45%,#C9971C_100%)]";
const goldText = "bg-[linear-gradient(135deg,#FFE27A_0%,#F5C518_50%,#D9A520_100%)] bg-clip-text text-transparent";
const eyebrow = "text-[12px] font-semibold uppercase tracking-[0.14em] text-[#F5C518]";
const h2 = "mt-2 text-[2rem] font-bold leading-[1.05] text-white sm:text-[2.3rem]";
const card = "rounded-[24px] border border-[#F5C518]/45 bg-[linear-gradient(180deg,#1b1b1b_0%,#121212_100%)] shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-colors hover:border-[#F5C518]";

function Title({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-5 sm:gap-8">
      <span className="hidden h-[2px] max-w-[190px] flex-1 bg-gradient-to-r from-transparent to-[#F5C518] sm:block" aria-hidden="true" />
      <h2 className="text-center text-[1.9rem] font-extrabold leading-[1.1] text-white sm:text-[2.4rem]">{children}</h2>
      <span className="hidden h-[2px] max-w-[190px] flex-1 bg-gradient-to-l from-transparent to-[#F5C518] sm:block" aria-hidden="true" />
    </div>
  );
}

export default function TaxiVipPage() {
  const whatsapp = taxiLink(generalMessage);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    name: "Taxi Privado VIP – ApuRimay Tours",
    url: absoluteUrl("/taxi-vip"),
    description,
    telephone: `+${companyInfo.taxiWhatsapp}`,
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    image: absoluteUrl("/og/taxi-vip.jpg"),
    provider: { "@id": organizationId },
    areaServed: ["Abancay", "Andahuaylas", "Chincheros", "Pampachiri", "Antabamba", "Cotabambas", "Cusco", "Apurímac"],
  };

  return (
    <main className="bg-[radial-gradient(ellipse_at_top,#2a2208_0%,#0d0d0d_45%,#0a0a0a_100%)] -mb-16 pb-28 text-white">
      <JsonLd data={structuredData} />
      <JsonLd data={faqJsonLd(faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Taxi Privado VIP", path: "/taxi-vip" }])} />

      {/* Portada */}
      <section className="relative overflow-hidden bg-[#0b0b0b] lg:flex lg:min-h-[max(400px,23vw)] lg:items-center">
        <div className="absolute inset-0 hidden bg-[radial-gradient(24%_75%_at_14%_50%,rgba(245,197,24,0.13)_0%,transparent_100%)] lg:block" aria-hidden="true" />
        <div className="relative aspect-[786/312] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[calc(50%+110px)]">
          <Image src={heroImage} alt="Auto y van de Taxi Privado VIP en una carretera de montaña al atardecer" fill preload fetchPriority="high" sizes="(max-width: 1023px) 100vw, 64vw" className="object-cover object-[78%_center] lg:object-[96%_center] xl:object-[82%_center]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,#0b0b0b_0%,transparent_22%)] lg:bg-[linear-gradient(90deg,#0b0b0b_0%,transparent_16%)]" />
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-y-0 left-0 h-full w-[14%]" aria-hidden="true">
            <defs><linearGradient id="taxi-arco" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE27A" /><stop offset="1" stopColor="#F5C518" stopOpacity="0" /></linearGradient></defs>
            <path d="M0 0H98Q25 35 0 85Z" fill="#0b0b0b" />
            <path d="M98 0Q25 35 0 85" fill="none" stroke="url(#taxi-arco)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <div className="section-wrap relative pb-14 pt-6 lg:pb-14 lg:pt-8">
          <div className="space-y-5 lg:max-w-[430px]">
            <h1 className="text-[2.5rem] font-extrabold leading-[1.05] sm:text-[3.2rem]">
              Taxi Privado <span className={goldText}>VIP</span><br />en Apurímac
            </h1>
            <div className={`h-[3px] w-20 rounded-full ${gold}`} aria-hidden="true" />
            <p className="text-[1.3rem] italic text-white">Viaja cómodo, seguro y a tu ritmo.</p>
            <p className="text-[16px] leading-7 text-white/80">Taxi en Abancay, viajes interprovinciales y traslados al aeropuerto.</p>
            <div className="flex flex-wrap gap-3">
              <a href={whatsapp} target="_blank" rel="noreferrer" className="wa-btn">Reservar por WhatsApp</a>
              <a href="#destinos" className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#F5C518]/80 px-6 text-[15px] font-semibold text-[#F5C518] transition-colors hover:bg-[#F5C518] hover:text-black">Ver destinos</a>
            </div>
          </div>
        </div>
        <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-8 w-full lg:h-12" aria-hidden="true">
          <defs><linearGradient id="taxi-base"><stop offset="0" stopColor="#F5C518" /><stop offset=".5" stopColor="#F5C518" stopOpacity=".25" /><stop offset="1" stopColor="#F5C518" /></linearGradient></defs>
          <path d="M0 0Q50 18 100 0V10H0Z" fill="#0d0d0d" />
          <path d="M0 0Q50 18 100 0" fill="none" stroke="url(#taxi-base)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
      </section>

      <div className="section-wrap">
      {/* Beneficios */}
      <section className="mt-12">
        <Title>Viaja con tranquilidad</Title>
        <div className="mt-7 grid gap-4 auto-rows-fr sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <article key={b.title} className={`${card} flex items-center gap-4 p-5`}>
              <svg viewBox="0 0 48 48" className="h-12 w-12 shrink-0 text-[#F5C518]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[b.icon]}</svg>
              <span className="w-px shrink-0 self-stretch bg-[#F5C518]/60" aria-hidden="true" />
              <div>
                <h3 className="text-[1.1rem] font-bold text-white">{b.title}</h3>
                <p className="mt-1 text-[14.5px] leading-6 text-white/75">{b.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Vehículos */}
      <section className="mt-16">
        <Title>Un vehículo para cada grupo</Title>
        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {vehicles.map((v) => (
            <article key={v.name} className="flex flex-col overflow-hidden rounded-[22px] border border-[#F5C518]/70 bg-[#100f0d] text-center shadow-[0_10px_30px_rgba(0,0,0,0.4)] transition-shadow hover:shadow-[0_0_34px_rgba(245,197,24,0.28)]">
              <div className="relative aspect-[358/190] w-full">
                <Image src={v.image} alt={`${v.name} para ${v.capacity.toLowerCase()}`} fill sizes="(max-width: 767px) 100vw, 33vw" className="object-cover" />
                <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#100f0d] to-transparent" />
              </div>
              <div className="flex flex-1 flex-col items-center px-5 pb-6 pt-1">
                <h3 className={`text-[1.6rem] font-extrabold ${goldText}`}>{v.capacity}</h3>
                <p className="mt-1 rounded-full border border-[#F5C518]/80 px-5 py-0.5 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#FFE27A]">{v.name}</p>
                <p className="mt-3 flex-1 text-[15px] leading-6 text-white/80">{v.text}</p>
                <a href={taxiLink(`Hola, quiero un Taxi VIP para ${v.capacity.toLowerCase()} (${v.name.toLowerCase()}).`)} target="_blank" rel="noreferrer" className="wa-btn mt-4 w-full max-w-[290px]">Consultar disponibilidad</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Destinos */}
      <section id="destinos" className="mt-16 scroll-mt-24">
        <Title>¿A dónde quieres ir?</Title>
        <p className="mx-auto mt-3 max-w-2xl text-center text-[16px] leading-7 text-white/70">Elige tu destino y escríbenos: te respondemos al instante con la disponibilidad.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {routes.map((r) => (
            <article key={r.title} className={`${card} flex flex-col p-5 sm:p-6`}>
              <h3 className="text-[1.25rem] font-bold text-white"><svg viewBox="0 0 24 24" className="mr-2 inline h-5 w-5 align-[-3px] text-[#F5C518]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s7-7.2 7-12.500a7 7 0 0 0-14 0C5 14.8 12 22 12 22Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>{r.title}</h3>
              <p className="mt-2 flex-1 text-[15px] leading-7 text-white/70">{r.text}</p>
              <a href={taxiLink(`Hola, quiero un Taxi VIP: ${r.title}.`)} target="_blank" rel="noreferrer" className="wa-btn mt-4">Consultar por WhatsApp</a>
            </article>
          ))}
          <article className="flex flex-col gap-4 rounded-[24px] border border-dashed border-[#F5C518]/60 bg-[#F5C518]/10 p-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between sm:p-6 lg:col-span-3">
            <div>
              <h3 className="text-[1.25rem] font-bold text-[#F5C518]">¿Otro destino?</h3>
              <p className="mt-1 text-[15px] leading-7 text-white/70">Viajamos a otras provincias y ciudades. Cuéntanos a dónde quieres ir.</p>
            </div>
            <a href={taxiLink("Hola, quiero un Taxi VIP a otro destino: ")} target="_blank" rel="noreferrer" className="wa-btn shrink-0">Consultar otro destino</a>
          </article>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className={`mt-16 rounded-[28px] ${gold} p-6 text-black shadow-[0_18px_42px_rgba(245,197,24,0.2)] sm:p-8`}>
        <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-black/70">Cómo funciona</p>
        <h2 className="mt-2 text-[2rem] font-extrabold leading-[1.05]">Reserva en 3 pasos</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step} className="flex gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black text-sm font-bold text-[#F5C518]">{i + 1}</span>
              <p className="pt-1 text-[15px] font-medium leading-7 text-black/85">{step}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section className="mt-16">
        <Title>Preguntas frecuentes</Title>
        <div className="mt-6 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className={`group ${card} p-5`}>
              <summary className="cursor-pointer list-none text-[16px] font-semibold text-white">
                <span className="mr-2 inline-block text-[#F5C518] transition-transform group-open:rotate-90">›</span>{f.q}
              </summary>
              <p className="mt-3 text-[15px] leading-7 text-white/70">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Enlaces a tours y hoteles */}
      <p className="mt-10 text-center text-[16px] leading-8 text-white/75">
        ¿Vienes de visita? Mira nuestros <Link href="/tours" className="font-semibold text-[#F5C518] underline underline-offset-4">tours en Apurímac</Link> y los <Link href="/hoteles" className="font-semibold text-[#F5C518] underline underline-offset-4">hoteles en Abancay</Link> para completar tu viaje.
      </p>

      {/* Llamado final */}
      <section className="mt-16 rounded-[28px] border border-[#F5C518]/50 bg-[#111] p-6 shadow-[0_0_40px_rgba(245,197,24,0.12)] sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
        <div className="flex max-w-2xl items-center gap-5">
          <Image src={logo} alt="" width={96} height={96} className="hidden h-24 w-24 shrink-0 sm:block" />
          <div>
          <p className={eyebrow}>Reserva tu taxi · 24 horas</p>
          <h2 className={h2}>¿Listo para viajar? Escríbenos y coordinamos tu traslado.</h2>
          <p className="mt-2 text-[15px] text-white/70">WhatsApp: +51 {companyInfo.taxiWhatsapp.slice(2).replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3")}</p>
          </div>
        </div>
        <div className="mt-5 sm:mt-0">
          <a href={whatsapp} target="_blank" rel="noreferrer" className="wa-btn">Pedir taxi por WhatsApp</a>
        </div>
      </section>

      {/* Botón flotante */}
      <a href={whatsapp} target="_blank" rel="noreferrer" aria-label="Pedir taxi VIP por WhatsApp" className="wa-btn fixed bottom-[calc(1.75rem+env(safe-area-inset-bottom))] left-4 z-40 sm:bottom-9 sm:left-8">
        Pide tu taxi
      </a>
      </div>
    </main>
  );
}
