import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/src/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/src/lib/seo";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";

// Fotos tomadas del diseño de referencia del cliente (ilustrativas). Reemplazar por fotos reales de hoteles cuando estén disponibles.
const heroImage = "/hoteles/portada.webp";

export const metadata = pageMetadata({
  title: "Hoteles en Abancay y Apurímac",
  description:
    "Hoteles y hospedajes en Abancay, Andahuaylas y otros destinos de Apurímac. Te ayudamos a elegir según tu presupuesto. Consulta por WhatsApp.",
  path: "/hoteles",
  image: "/og/hoteles.jpg",
  imageAlt: "Hospedaje rodeado de montañas",
});

const categories = [
  { title: "Económico", image: "/hoteles/economico.webp", alt: "Habitación sencilla con cama doble y ventana a las montañas", text: "Hospedajes limpios y bien ubicados para viajeros que buscan comodidad a buen precio." },
  { title: "Turístico", image: "/hoteles/turistico.webp", alt: "Habitación con dos camas, textiles andinos y balcón", text: "Hoteles con habitaciones privadas, desayuno y atención para familias y grupos." },
  { title: "Superior", image: "/hoteles/superior.webp", alt: "Habitación amplia con cama grande y muro de piedra", text: "Hoteles de mayor categoría con más servicios, ideales para viajes de trabajo o descanso." },
  { title: "Campestre", image: "/hoteles/campestre.webp", alt: "Casa de campo de piedra con jardín y montañas", text: "Alojamientos rodeados de naturaleza para desconectarte y descansar fuera de la ciudad." },
];

const destinations = [
  { title: "Abancay", text: "Hospedaje en el centro de la ciudad, cerca de la plaza, restaurantes y terminal." },
  { title: "Andahuaylas", text: "Alojamiento cerca del centro y del aeropuerto, ideal para visitar Pacucha y Sóndor." },
  { title: "Alrededores de Abancay", text: "Opciones campestres en el valle, cerca de atractivos como Saywite y el Ampay." },
  { title: "Otros destinos de Apurímac", text: "Cuéntanos a dónde viajas y buscamos opciones para ti." },
];

const benefits = [
  "Te recomendamos opciones según tu presupuesto, fechas y número de personas.",
  "Coordinamos tu hospedaje junto con tus tours y tu Taxi VIP, todo en un solo lugar.",
  "Te ayudamos a elegir una ubicación cómoda para tus salidas.",
];

const steps = [
  "Escríbenos por WhatsApp con la ciudad, las fechas y cuántas personas viajan.",
  "Te enviamos opciones de hospedaje según lo que buscas.",
  "Eliges y coordinamos tu reserva junto con el resto de tu viaje.",
];

const petrol = "#0b3d45";
const sectionTitle = "flex items-center gap-4 text-[1.9rem] font-bold leading-[1.1] text-[#0b3d45] sm:text-[2.4rem]";
const goldBar = <span className="h-[3px] w-12 shrink-0 rounded bg-[#d9a520] sm:w-16" aria-hidden="true" />;
const card = "rounded-[20px] border border-[#ece4d6] bg-white shadow-[0_10px_28px_rgba(11,61,69,0.08)]";
export default function HotelesPage() {
  const whatsapp = buildWhatsAppLink("Hola, quiero información sobre hoteles en Apurímac.");

  return (
    <main className="-mb-16 bg-[#faf6ef] pb-20 text-[#193c36]">
      <JsonLd data={breadcrumbJsonLd([{ name: "Hoteles", path: "/hoteles" }])} />
      {/* Portada dividida, de borde a borde */}
      <section className="relative overflow-hidden bg-[#0b3d45] md:min-h-[440px]">
        <div className="relative h-56 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[58%]">
          <Image src={heroImage} alt="Hospedaje rodeado de montañas en Apurímac" fill preload fetchPriority="high" sizes="(max-width: 767px) 100vw, 58vw" className="object-cover" />
        </div>
        {/* Panel petróleo con filo dorado */}
        <div className="absolute inset-y-0 left-0 hidden w-[50%] bg-[#d9a520] [clip-path:polygon(0_0,100%_0,calc(100%-90px)_100%,0_100%)] md:block" aria-hidden="true" />
        <div className="absolute inset-y-0 left-0 hidden w-[calc(50%-5px)] bg-[#0b3d45] [clip-path:polygon(0_0,100%_0,calc(100%-90px)_100%,0_100%)] md:block" aria-hidden="true" />
        <div className="section-wrap relative">
          <div className="max-w-[560px] space-y-5 py-10 text-white md:py-16 md:pr-24">
            <p className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#e9b949]">
              <span className="h-[3px] w-8 rounded bg-[#d9a520]" aria-hidden="true" />Hospedaje en Apurímac
            </p>
            <h1 className="text-[2.5rem] font-bold leading-[1.05] sm:text-[3.3rem]">Hoteles en Abancay<br />y Apurímac</h1>
            <p className="text-[18px] leading-8 text-white/90">Encuentra el hospedaje ideal para tu viaje.</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a href={whatsapp} target="_blank" rel="noreferrer" className="wa-btn">Consultar por WhatsApp</a>
              <a href="#tipos" className="inline-flex items-center justify-center rounded-full border-2 border-white px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-white/10">Ver opciones</a>
            </div>
          </div>
        </div>
      </section>

      <div className="section-wrap">
        {/* Tipos de hospedaje */}
        <section id="tipos" className="scroll-mt-24 pt-12">
          <h2 className={sectionTitle}>{goldBar}Elige tu tipo de hospedaje</h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <article key={c.title} className={`${card} flex flex-col overflow-hidden`}>
                <div className="relative h-44">
                  <Image src={c.image} alt={c.alt} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-[1.5rem] font-bold text-[#0b3d45]">{c.title}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-7 text-[#5b6770]">{c.text}</p>
                  <a href={buildWhatsAppLink(`Hola, quiero consultar disponibilidad de hotel ${c.title.toLowerCase()} en Apurímac.`)} target="_blank" rel="noreferrer" className="wa-btn wa-btn-sm mt-4">Consultar disponibilidad</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Destinos */}
        <section className="pt-14">
          <h2 className={sectionTitle}>{goldBar}Hoteles en los principales destinos</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {destinations.map((d) => (
              <article key={d.title} className={`${card} flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6`}>
                <div>
                  <h3 className="text-[1.25rem] font-bold text-[#0b3d45]"><span className="mr-2" aria-hidden="true">📍</span>{d.title}</h3>
                  <p className="mt-1 text-[15px] leading-7 text-[#5b6770]">{d.text}</p>
                </div>
                <a href={buildWhatsAppLink(`Hola, busco hotel en ${d.title}.`)} target="_blank" rel="noreferrer" className="wa-btn shrink-0">Consultar</a>
              </article>
            ))}
          </div>
        </section>

        {/* Todo coordinado + pasos */}
        <section className="grid gap-5 pt-14 lg:grid-cols-2">
          <div className={`${card} p-6 sm:p-8`}>
            <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#b8860b]"><span className="h-[3px] w-6 rounded bg-[#d9a520]" aria-hidden="true" />Por qué con nosotros</p>
            <h2 className="mt-3 text-[1.8rem] font-bold leading-[1.1] text-[#0b3d45]">Todo tu viaje, coordinado en un solo lugar</h2>
            <ul className="mt-5 space-y-3">
              {benefits.map((b) => (
                <li key={b} className="flex gap-3 text-[15px] leading-7 text-[#5b6770]">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#d9a520]" aria-hidden="true" />{b}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-5">
              <Link href="/tours" className="text-[15px] font-semibold text-[#0e6b73] hover:underline">Ver tours en Apurímac →</Link>
              <Link href="/taxi-vip" className="text-[15px] font-semibold text-[#0e6b73] hover:underline">Taxi privado en Abancay →</Link>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[20px] bg-[#0b3d45] p-6 text-white shadow-[0_18px_42px_rgba(11,61,69,0.2)] sm:p-8">
            <span className="absolute inset-y-0 left-0 w-[5px] bg-[#d9a520]" aria-hidden="true" />
            <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#e9b949]"><span className="h-[3px] w-6 rounded bg-[#d9a520]" aria-hidden="true" />Cómo funciona</p>
            <h2 className="mt-3 text-[1.8rem] font-bold leading-[1.1]">Reserva en 3 pasos</h2>
            <div className="mt-5 space-y-4">
              {steps.map((step, i) => (
                <div key={step} className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d9a520] text-sm font-bold text-[#0b3d45]">{i + 1}</span>
                  <p className="pt-1 text-[15px] leading-7 text-white/85">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Llamado final */}
        <section className="pt-14">
          <div className="relative overflow-hidden rounded-[20px] bg-[#0b3d45] p-7 text-white sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-10" style={{ backgroundColor: petrol }}>
            <span className="absolute inset-x-0 top-0 h-[4px] bg-[#d9a520]" aria-hidden="true" />
            <div className="max-w-2xl">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#e9b949]">¿Ya tienes fechas?</p>
              <h2 className="mt-2 text-[1.9rem] font-bold leading-[1.1] sm:text-[2.2rem]">Escríbenos y te ayudamos a encontrar tu hotel.</h2>
            </div>
            <div className="mt-6 sm:mt-0">
              <a href={whatsapp} target="_blank" rel="noreferrer" className="wa-btn">Consultar por WhatsApp</a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
