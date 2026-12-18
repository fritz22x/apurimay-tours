"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { tours } from "@/src/data/tours";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";

const tour = tours[0];
export function AdventureGuide() {
  const [open, setOpen] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    close.current?.focus();
    function key(event: KeyboardEvent) {
      if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); }
    }
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", outside); };
  }, [open]);
  function dismiss() { setOpen(false); trigger.current?.focus(); }
  // La página de Taxi VIP tiene su propio estilo: allí no se muestra la mascota.
  if (pathname.startsWith("/taxi-vip")) return null;
  return <div className={`adventure-guide ${open ? "guide-open" : ""} ${motionPaused ? "guide-motion-paused" : ""}`} ref={root}>
    {open && <section className="guide-panel" id="adventure-guide-panel" aria-label="Guía de Pampachiri">
      <div className="guide-panel-top"><span>APURIMAY · TU GUÍA DE AVENTURAS</span><button ref={close} onClick={dismiss} aria-label="Cerrar guía">×</button></div>
      <h2>¡Hola! ¿Exploramos<br />Pampachiri?</h2>
      <p>Descubre la Casa de los Pitufos y los paisajes del Bosque de Piedras. ¿Cómo te ayudo?</p>
      <div className="guide-options">
        <Link href={`/tours/${tour.slug}`} onClick={dismiss}><span aria-hidden="true">⌂</span> Ver el tour <span aria-hidden="true">↗</span></Link>

        <a href={buildWhatsAppLink("Hola, me interesa el tour a la Casa de los Pitufos y Pampachiri. Quisiera consultar fechas, precios y disponibilidad.")} target="_blank" rel="noreferrer" className="wa-btn guide-whatsapp">Hablar por WhatsApp</a>
      </div>
      <p className="guide-footnote">Tu aventura empieza con una consulta.</p>
    </section>}
    {!open && !minimized && <div className="guide-walk-stage">
      <button className="guide-walker" aria-label="Tocar al pitufo para conversar" onClick={() => { setOpen(true); }}><span className="guide-walk-direction"><span className="guide-walk-sprite" aria-hidden="true" /></span></button>
    </div>}
    <div className="guide-launcher-row">
      {!open && !minimized && <button className="guide-minimize" aria-label="Minimizar personaje" onClick={() => setMinimized(true)}>×</button>}
      {!open && !minimized && <button className="guide-motion-toggle" onClick={() => setMotionPaused(value => !value)} aria-label={motionPaused ? "Reanudar paseo del pitufo" : "Pausar paseo del pitufo"} aria-pressed={motionPaused}>{motionPaused ? "▶" : "Ⅱ"}</button>}
      <button ref={trigger} className={`guide-launcher ${minimized && !open ? "guide-compact" : ""}`} onClick={() => { setOpen(value => !value); setMinimized(false); }} aria-expanded={open} aria-controls="adventure-guide-panel" aria-label={open ? "Cerrar guía de Pampachiri" : "Abrir guía de Pampachiri"}>
        <Image src={open || minimized ? "/mascota/guia-pitufo.webp" : "/mascota/casita.webp"} alt="" width={140} height={140} unoptimized />
        {!open && <span>{minimized ? "Tu guía" : "¡Tócame y exploramos!"}</span>}
      </button>
    </div>
  </div>;
}
