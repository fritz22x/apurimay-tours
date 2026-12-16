"use client";
import { useState, type FormEvent } from "react";
import { tours } from "@/src/data/tours";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";

export function ContactForm() {
  const [preparedLink, setPreparedLink] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = `Hola, soy ${data.get("name")}. Quiero consultar un viaje con ApuRimay Tours.\nContacto: ${data.get("contact")}\nTour: ${data.get("tour") || "Quisiera una recomendación"}\nFecha tentativa: ${data.get("date") || "Por coordinar"}\n${data.get("message")}`;
    const link = buildWhatsAppLink(message);
    window.open(link, "_blank", "noopener,noreferrer");
    setPreparedLink(link);
  }
  return <form onSubmit={submit} className="contact-form">
    <div className="form-columns"><label>Nombre<input name="name" autoComplete="name" placeholder="¿Cómo te llamas?" required maxLength={100} /></label><label>WhatsApp o correo<input name="contact" autoComplete="email" placeholder="Tu medio de contacto" required maxLength={160} /></label></div>
    <div className="form-columns"><label>Tour de interés<select name="tour" defaultValue=""><option value="">Ayúdame a elegir</option>{tours.map(tour => <option key={tour.slug} value={tour.title}>{tour.title}</option>)}</select></label><label>Fecha tentativa<input name="date" type="date" /></label></div>
    <label>Mensaje<textarea name="message" rows={4} placeholder="Cuéntanos cuántas personas viajan y cómo podemos ayudarte…" required maxLength={2000} /></label>
    <p className="form-note">Tu consulta se prepara en WhatsApp. Allí podrás revisarla y enviarla a la agencia.</p>
    <button className="button-primary" type="submit">Preparar consulta en WhatsApp <span aria-hidden="true">↗</span></button>
    {preparedLink && <p role="status" className="form-note">Consulta preparada. Completa el envío en WhatsApp. <a href={preparedLink} target="_blank" rel="noreferrer">Abrir WhatsApp</a> si la ventana no se abrió.</p>}
  </form>;
}
