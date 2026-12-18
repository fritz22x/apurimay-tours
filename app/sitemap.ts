import type { MetadataRoute } from "next";
import { tours } from "@/src/data/tours";
import { absoluteUrl } from "@/src/lib/seo";

// Actualizar esta fecha solo cuando cambie el contenido de las páginas.
const lastModified = "2026-12-18";

const staticRoutes: { path: string; images?: string[] }[] = [
  { path: "/", images: ["/og-image.jpg"] },
  { path: "/tours" },
  { path: "/taxi-vip", images: ["/taxi/portada.webp"] },
  { path: "/hoteles", images: ["/hoteles/portada.webp"] },
  { path: "/contacto" },
  { path: "/sobre-nosotros" },
  { path: "/testimonios" },
  { path: "/libro-de-reclamaciones" },
  { path: "/terminos-y-condiciones" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...staticRoutes, ...tours.map((tour) => ({ path: `/tours/${tour.slug}`, images: tour.images }))].map(
    ({ path, images }) => ({
      url: absoluteUrl(path),
      lastModified,
      ...(images ? { images: images.map((image) => absoluteUrl(image)) } : {}),
    }),
  );
}
