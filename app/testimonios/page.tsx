import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { tours } from "@/src/data/tours";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";

export const metadata: Metadata = {
  title: "Testimonios",
  description:
    "Experiencias de viajeros que exploraron Apurímac con ApuRimay Tours. Comparte la tuya o pide referencias por WhatsApp.",
  alternates: {
    canonical: "/testimonios",
  },
};

const moments = tours.map((tour) => ({
  slug: tour.slug,
  image: tour.images[0],
  label: tour.title.replace(/^Full Day\s+/i, ""),
}));

const shareMessage =
  "Hola, viajé con ApuRimay Tours y quiero compartir mi experiencia:";
const referencesMessage =
  "Hola, antes de reservar quisiera referencias de viajeros que hicieron sus tours.";

export default function TestimoniosPage() {
  return (
    <main className="section-wrap py-10 text-[#193c36] sm:py-14">
      <section className="tone-neutral rounded-[28px] p-6 sm:p-8">
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0961a8]">
          Testimonios
        </p>
        <h1 className="mt-3 text-[2.4rem] font-bold leading-[1.02] text-[#123d5b]">
          Experiencias de viajeros
        </h1>
        <p className="mt-4 max-w-3xl text-[16px] leading-8 text-[#536d80]">
          Cada salida es distinta y nos gusta que quienes ya viajaron con nosotros
          cuenten cómo les fue. Si estás por reservar, podemos ponerte en contacto
          con referencias reales; y si ya hiciste un tour, nos encantará leer tu
          experiencia.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="button-primary" href={buildWhatsAppLink(shareMessage)} target="_blank" rel="noreferrer">
            Compartir mi experiencia
          </a>
          <a className="button-soft" href={buildWhatsAppLink(referencesMessage)} target="_blank" rel="noreferrer">
            Pedir referencias
          </a>
        </div>
      </section>

      <section className="mt-8">
        <p className="eyebrow">MOMENTOS EN RUTA</p>
        <div className="moments-grid">
          {moments.map((moment) => (
            <Link key={moment.slug} href={`/tours/${moment.slug}`}>
              <figure>
                <Image src={moment.image} alt={moment.label} fill sizes="(max-width: 900px) 50vw, 25vw" className="object-cover" />
                <figcaption>{moment.label}</figcaption>
              </figure>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <p className="eyebrow">LO QUE CUIDAMOS EN CADA SALIDA</p>
        <div className="share-grid">
          <div>
            <h3>Información clara antes de salir</h3>
            <p>Horario, punto de encuentro, qué llevar y qué incluye cada modalidad, todo confirmado por WhatsApp.</p>
          </div>
          <div>
            <h3>Tiempo para disfrutar</h3>
            <p>Paradas pensadas para fotografiar, caminar y conocer cada lugar sin correr.</p>
          </div>
          <div>
            <h3>Atención local</h3>
            <p>Somos de Abancay y conocemos las rutas de Apurímac, su clima y sus accesos.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
