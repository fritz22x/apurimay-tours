import Image from "next/image";
import Link from "next/link";
import type { Tour } from "@/src/data/tours";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";
export function TourCard({ tour }: { tour: Tour }) {
  return <article className="natural-tour-card"><Link href={`/tours/${tour.slug}`} className="card-photo" aria-label={`Ver ${tour.title}`}><Image src={tour.images[0]} alt={tour.title} fill sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 370px" className="object-cover" /><span className="duration-badge">{tour.duration}</span></Link><div className="card-content"><p className="card-location">{tour.location}</p><h3><Link href={`/tours/${tour.slug}`}>{tour.title}</Link></h3><p className="card-description">{tour.shortDescription}</p><p className="card-inquiry">Planifica tu salida con atención personalizada.</p><div className="card-actions"><Link href={`/tours/${tour.slug}`} className="button-soft">Ver tour ↗</Link><a href={buildWhatsAppLink(`Hola, me interesa ${tour.title}. Quisiera consultar disponibilidad y tarifas.`)} target="_blank" rel="noreferrer" className="button-primary" aria-label={`Consultar ${tour.title} por WhatsApp`}>Consultar</a></div></div></article>;
}
