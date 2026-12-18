"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";
const links = [["/", "Inicio"], ["/tours", "Tours"], ["/taxi-vip", "Taxi VIP"], ["/hoteles", "Hoteles"], ["/sobre-nosotros", "Nosotros"], ["/contacto", "Contacto"]];
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const whatsapp = buildWhatsAppLink("Hola, quiero información sobre los tours de ApuRimay Tours.");
  return <header className="site-header"><div className="section-wrap header-inner">
    <Link href="/" className="brand" aria-label="ApuRimay Tours, inicio"><svg viewBox="0 0 64 40" fill="none" aria-hidden="true"><path d="M3 33 22 12l8 9L42 5l19 28M13 32l11-12 7 8L42 14l10 13" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg><span>ApuRimay<span className="brand-subtitle">Tours</span></span></Link>
    <nav className="desktop-nav" aria-label="Navegación principal">{links.map(([href, label]) => <Link key={href} href={href} aria-current={(href === "/" ? pathname === href : pathname.startsWith(href)) ? "page" : undefined}>{label}</Link>)}</nav>
    <a className="wa-btn header-whatsapp" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
    <button className="menu-toggle" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
  </div>{open && <nav id="mobile-nav" className="mobile-nav section-wrap" aria-label="Navegación móvil">{links.map(([href,label]) => <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}<a href={whatsapp} target="_blank" rel="noreferrer" className="wa-btn">Consultar por WhatsApp</a></nav>}</header>;
}
