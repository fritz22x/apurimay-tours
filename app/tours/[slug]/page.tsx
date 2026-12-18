import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTourBySlug, tours } from "@/src/data/tours";
import { JsonLd } from "@/src/components/JsonLd";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd, organizationId, pageMetadata } from "@/src/lib/seo";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";
import { TourImageSwitcher } from "./TourImageSwitcher";

type TourDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return tours.map((tour) => ({
    slug: tour.slug,
  }));
}

export async function generateMetadata({
  params,
}: TourDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTourBySlug(slug);

  if (!tour) {
    return {
      title: "Tour no encontrado",
      description: "El tour que buscas no está disponible.",
    };
  }

  return pageMetadata({
    title: tour.seoTitle,
    description: tour.seoDescription,
    path: `/tours/${tour.slug}`,
    image: `/og/${tour.slug}.jpg`,
    imageAlt: tour.imageAlts[0],
  });
}

export default async function TourDetailPage({ params }: TourDetailPageProps) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);

  if (!tour) {
    notFound();
  }

  const whatsappLink = buildWhatsAppLink(`Hola, me interesa ${tour.title}. Quisiera consultar disponibilidad y recibir una cotización.`);

  const path = `/tours/${tour.slug}`;
  const tripJsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.title,
    description: tour.seoDescription,
    url: absoluteUrl(path),
    image: tour.images.map((image) => absoluteUrl(image)),
    touristType: tour.experienceType,
    provider: { "@id": organizationId },
    itinerary: {
      "@type": "ItemList",
      itemListElement: tour.itinerary.map((step, index) => ({ "@type": "ListItem", position: index + 1, name: step })),
    },
  };

  return (
    <main className="pb-14 pt-4 text-[#193c36] sm:pb-18 sm:pt-5">
      <JsonLd data={tripJsonLd} />
      <JsonLd data={faqJsonLd(tour.faq)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Tours", path: "/tours" }, { name: tour.seoTitle, path }])} />
      <nav aria-label="Ruta de navegación" className="section-wrap mb-3 text-[14px] text-[#536d80]">
        <Link href="/" className="hover:underline">Inicio</Link> <span aria-hidden="true">›</span> <Link href="/tours" className="hover:underline">Tours en Apurímac</Link> <span aria-hidden="true">›</span> <span aria-current="page">{tour.seoTitle}</span>
      </nav>
      <section className="section-wrap">
        <article className="grid gap-4 rounded-[32px] border border-[#e6ddd0] bg-[linear-gradient(180deg,#fffdf9_0%,#faf6ef_100%)] p-3 shadow-[0_20px_48px_rgba(15,23,42,0.06)] sm:p-4 lg:grid-cols-[1.28fr_0.72fr] lg:gap-5">
          <div className="overflow-hidden rounded-[26px] border border-[#e7dfd3] bg-[linear-gradient(180deg,#fffefd_0%,#fbf8f2_100%)] shadow-[0_12px_24px_rgba(15,23,42,0.05)]">
            <div className="space-y-4 border-b border-[#e5edf5] px-4 py-5 sm:px-5 sm:py-6 lg:px-6">
              <div className="space-y-3">
                <h1 className="max-w-[44rem] text-[2rem] font-bold leading-[0.98] text-[#123d5b] sm:text-[2.8rem] lg:text-[3.15rem] [font-family:var(--font-sora)]">
                  {tour.title}
                </h1>
                <p className="max-w-[42rem] text-[16px] leading-7 text-[#536d80]">
                  {tour.heroDescription}
                </p>
              </div>
            </div>

            <div className="p-4 sm:p-5 lg:p-6">
              <TourImageSwitcher images={tour.images} alts={tour.imageAlts} title={tour.title} />
            </div>

            <div className="space-y-5 border-t border-[#e5edf5] p-4 sm:space-y-6 sm:p-5 lg:p-6">
              <div className="flex flex-wrap gap-2 text-slate-600">
                <span className="rounded-full bg-[#fff2e8] px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0961a8]">
                  Tour destacado
                </span>
                <span className="rounded-full bg-[#F8FAFC] px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#123d5b]">
                  {tour.duration}
                </span>
                <span className="rounded-full bg-[#F8FAFC] px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#123d5b]">
                  {tour.location}
                </span>
                {tour.experienceType ? (
                  <span className="rounded-full bg-[#F8FAFC] px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#123d5b]">
                    {tour.experienceType}
                  </span>
                ) : null}
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="wa-btn wa-btn-lg"
              >
                Consultar por WhatsApp
              </a>

              <div className="tone-neutral grid gap-3 rounded-[22px] p-4 sm:grid-cols-3 sm:gap-4">
                <div className="space-y-1">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#536d80]">
                    Duración
                  </p>
                  <p className="text-[15px] font-semibold text-[#123d5b]">{tour.duration}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#536d80]">
                    Ubicación
                  </p>
                  <p className="text-[15px] font-semibold text-[#123d5b]">{tour.location}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#536d80]">Reserva</p>
                  <a href={whatsappLink} target="_blank" rel="noreferrer" className="wa-btn wa-btn-sm mt-1">Solicitar cotización</a>
                </div>
              </div>

              {tour.modes?.length ? (
                <section className="tone-warm rounded-[22px] p-5 sm:p-6">
                  <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0961a8]">
                    Modalidades disponibles
                  </h2>
                  <div className="mt-5 space-y-4">
                    {tour.modes.map((mode) => (
                      <article
                        key={mode.name}
                        className="rounded-[18px] border border-[#e9dfd1] bg-white/80 p-4"
                      >
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <h3 className="text-[16px] font-semibold text-[#123d5b]">
                              {mode.name}
                            </h3>
                            <p className="mt-1 text-sm leading-6 text-[#536d80]">
                              {mode.summary}
                            </p>
                          </div>

                        </div>

                        <div className="mt-4 grid gap-4 lg:grid-cols-2">
                          <div>
                            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#123d5b]">
                              Incluye
                            </p>
                            <ul className="mt-3 space-y-2 text-sm leading-6 text-[#536d80]">
                              {mode.includes.map((item) => (
                                <li key={item} className="flex gap-2.5">
                                  <span className="mt-2 h-2 w-2 rounded-full bg-[#0961a8]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#123d5b]">
                              No incluye
                            </p>
                            <ul className="mt-3 space-y-2 text-sm leading-6 text-[#536d80]">
                              {mode.excludes.map((item) => (
                                <li key={item} className="flex gap-2.5">
                                  <span className="mt-2 h-2 w-2 rounded-full bg-[#123d5b]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ) : null}

              <section className="tone-neutral space-y-6 rounded-[22px] p-5 sm:p-6">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0961a8]">
                      Descripción
                    </p>
                    <h2 className="text-[1.9rem] font-bold leading-[1.08] text-[#123d5b] sm:text-[2.15rem]">
                      {tour.title}
                    </h2>
                  </div>
                  <div className="space-y-4 text-[16px] leading-8 text-[#536d80]">
                    <p>{tour.description}</p>
                  </div>
                </div>

                <div className="border-t border-[#e5edf5] pt-5">
                  <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0961a8]">
                    Por qué vale la pena visitarlo
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm leading-7 text-[#536d80] sm:text-[15px]">
                    {tour.highlights.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-2 w-2 rounded-full bg-[#0961a8]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#e5edf5] pt-5">
                  <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0961a8]">
                    Itinerario del tour
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm leading-7 text-[#536d80] sm:text-[15px]">
                    {tour.itinerary.map((item, index) => (
                      <li key={item} className="flex gap-3.5">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#eef6fb] text-[13px] font-semibold text-[#123d5b]">
                          {index + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#e5edf5] pt-5">
                  <div className="grid gap-4 lg:grid-cols-2">
                    <section className="rounded-[18px] bg-[linear-gradient(180deg,#fff8ee_0%,#fdf3e7_100%)] p-4">
                      <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0961a8]">
                        Mejor época para ir
                      </h2>
                      <p className="mt-3 text-sm leading-7 text-[#536d80] sm:text-[15px]">
                        {tour.bestSeason}
                      </p>
                    </section>

                    <section className="rounded-[18px] bg-[linear-gradient(180deg,#f7fafc_0%,#f1f6fb_100%)] p-4">
                      <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#123d5b]">
                        Punto de salida
                      </h2>
                      <p className="mt-3 text-sm leading-7 text-[#536d80] sm:text-[15px]">
                        {tour.departurePoint}
                      </p>
                    </section>
                  </div>
                </div>
              </section>
            </div>
          </div>

          <aside className="space-y-4">
            <section className="rounded-[26px] border border-[#e7dfd3] bg-white p-5 shadow-[0_12px_24px_rgba(15,23,42,0.05)] sm:p-6">
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0961a8]">
                Incluye
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[#536d80] sm:text-[15px]">
                {tour.includes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-[#0961a8]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-[26px] border border-[#e7dfd3] bg-white p-5 shadow-[0_12px_24px_rgba(15,23,42,0.05)] sm:p-6">
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#123d5b]">
                No incluye
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[#536d80] sm:text-[15px]">
                {tour.notIncluded.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-[#123d5b]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-[26px] border border-[#e7dfd3] bg-white p-5 shadow-[0_12px_24px_rgba(15,23,42,0.05)] sm:p-6">
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0961a8]">
                Recomendaciones
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[#536d80] sm:text-[15px]">
                {tour.recommendations.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-[#0961a8]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {tour.observations?.length ? (
              <section className="rounded-[26px] border border-[#e7dfd3] bg-white p-5 shadow-[0_12px_24px_rgba(15,23,42,0.05)] sm:p-6">
                <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#123d5b]">
                  Observaciones
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-[#536d80] sm:text-[15px]">
                  {tour.observations.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-[#123d5b]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </aside>
        </article>
      </section>

      <section className="section-wrap mt-8">
        <div className="rounded-[28px] border border-[#e6ddd0] bg-white p-5 shadow-[0_12px_24px_rgba(15,23,42,0.05)] sm:p-6">
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0961a8]">
            Preguntas frecuentes
          </h2>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {tour.faq.map((item) => (
              <article
                key={item.question}
                className="rounded-[18px] border border-[#e5edf5] bg-[#fcfdfd] p-4"
              >
                <h3 className="text-[16px] font-semibold text-[#123d5b]">{item.question}</h3>
                <p className="mt-2 text-sm leading-7 text-[#536d80] sm:text-[15px]">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap mt-8">
        <div className="rounded-[28px] border border-[#e6ddd0] bg-white p-5 shadow-[0_12px_24px_rgba(15,23,42,0.05)] sm:p-6">
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0961a8]">Completa tu viaje</h2>
          <ul className="mt-4 grid gap-3 text-[15px] font-semibold text-[#123d5b] sm:grid-cols-2 lg:grid-cols-3">
            {[
              ...tours.filter((other) => other.slug !== tour.slug).map((other) => ({ href: `/tours/${other.slug}`, label: other.seoTitle })),
              { href: "/taxi-vip", label: "Taxi privado en Abancay y a Cusco" },
              { href: "/hoteles", label: "Hoteles en Abancay y Apurímac" },
            ].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block rounded-[18px] border border-[#e5edf5] bg-[#fcfdfd] p-4 transition-colors hover:bg-[#eef6fb]">{item.label} <span aria-hidden="true">→</span></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
