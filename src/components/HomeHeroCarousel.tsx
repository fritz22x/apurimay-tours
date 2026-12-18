"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  { src: "/hero/ampay-panoramica.webp", title: "Santuario Nacional de Ampay", alt: "Laguna del Ampay rodeada de montañas y bosque en Apurímac" },
  { src: "/hero/pacucha-panoramica.webp", title: "Laguna Pacucha", alt: "Botes en la laguna Pacucha, Apurímac" },
  { src: "/hero/pampachiri-panoramica.webp", title: "Casa de los Pitufos · Pampachiri", alt: "Casa de los Pitufos en Pampachiri, Apurímac" },
  { src: "/hero/saywite-panoramica.webp", title: "Saywite", alt: "Sitio arqueológico de Saywite en Apurímac" },
];

export function HomeHeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  // Las demás fotos se descargan después de la primera, para que la portada aparezca rápido.
  const [loadAll, setLoadAll] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoadAll(true), 3500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive(current => (current + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, active]);

  return <>
    <div className="hero-slides" aria-hidden="true">
      {slides.map((slide, index) => (index === 0 || loadAll) && <Image key={slide.src} src={slide.src} alt="" fill quality={85} preload={index === 0} loading={index === 0 ? undefined : "eager"} fetchPriority={index === 0 ? "high" : "low"} sizes="(max-width: 1200px) 100vw, 1160px" className={`hero-slide ${index === active ? "is-active" : ""}`} />)}
    </div>
    <div className="hero-carousel-controls" role="group" aria-label="Fotos de Apurímac">
      <div className="hero-dots">{slides.map((slide, index) => <button key={slide.src} type="button" onClick={() => { setLoadAll(true); setActive(index); }} aria-label={`Mostrar foto: ${slide.title}`} aria-pressed={index === active} className={index === active ? "is-active" : ""}><span /></button>)}</div>
      {!reducedMotion && <button type="button" className="hero-pause" onClick={() => setPaused(value => !value)} aria-label={paused ? "Reanudar rotación de fotos" : "Pausar rotación de fotos"}>{paused ? "▶" : "Ⅱ"}</button>}
    </div>
    <span className="hero-caption" role="img" aria-label={slides[active].alt}>{slides[active].title} · Apurímac</span>
  </>;
}
