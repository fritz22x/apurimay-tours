"use client";

import { useState, type FormEvent } from "react";
import { companyInfo } from "@/src/data/company";
import { tours } from "@/src/data/tours";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";

type ComplaintSheet = {
  code: string;
  date: string;
  fields: [string, string][];
  text: string;
};

function buildCode(now: Date) {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `HR-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
}

export function ComplaintBookForm() {
  const [sheet, setSheet] = useState<ComplaintSheet | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const now = new Date();
    const code = buildCode(now);
    const date = now.toLocaleString("es-PE", { dateStyle: "long", timeStyle: "short" });
    const isMinor = data.get("minor") === "on";

    const fields: [string, string][] = [
      ["Hoja de reclamación N.°", code],
      ["Fecha", date],
      ["Proveedor", `${companyInfo.name} - ${companyInfo.legalName}`],
      ["RUC", companyInfo.ruc],
      ["Dirección del proveedor", companyInfo.address],
      ["Nombre del consumidor", value("name")],
      ["Documento de identidad", `${value("docType")} ${value("docNumber")}`],
      ["Domicilio", value("address")],
      ["Teléfono", value("phone")],
      ["Correo electrónico", value("email")],
      ...(isMinor ? [["Padre, madre o apoderado", value("guardian")] as [string, string]] : []),
      ["Bien contratado", value("itemType")],
      ["Servicio o tour", value("service") || "No especificado"],
      ["Monto reclamado", value("amount") ? `S/ ${value("amount")}` : "No indica"],
      ["Tipo", value("kind") === "queja" ? "Queja" : "Reclamo"],
      ["Detalle", value("detail")],
      ["Pedido del consumidor", value("request")],
    ];

    const text = [
      "LIBRO DE RECLAMACIONES - HOJA DE RECLAMACIÓN",
      ...fields.map(([label, content]) => `${label}: ${content}`),
    ].join("\n");

    setSheet({ code, date, fields, text });
    requestAnimationFrame(() => document.getElementById("hoja-generada")?.scrollIntoView({ behavior: "smooth" }));
  }

  if (sheet) {
    const mailto = `mailto:${companyInfo.email}?subject=${encodeURIComponent(`Libro de reclamaciones ${sheet.code}`)}&body=${encodeURIComponent(sheet.text)}`;
    return (
      <div id="hoja-generada" className="complaint-sheet">
        <p className="eyebrow">HOJA DE RECLAMACIÓN GENERADA</p>
        <h2>N.° {sheet.code}</h2>
        <p className="form-note">
          Envía tu hoja por correo o WhatsApp para registrarla y guarda una copia
          (imprímela o guárdala como PDF). Te responderemos en un plazo máximo de
          15 días hábiles.
        </p>
        <dl>
          {sheet.fields.map(([label, content]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{content}</dd>
            </div>
          ))}
        </dl>
        <div className="complaint-actions">
          <a className="button-primary" href={mailto}>Enviar por correo</a>
          <a className="button-soft" href={buildWhatsAppLink(sheet.text)} target="_blank" rel="noreferrer">Enviar por WhatsApp</a>
          <button type="button" className="button-soft" onClick={() => window.print()}>Imprimir o guardar PDF</button>
          <button type="button" className="button-soft" onClick={() => setSheet(null)}>Nueva hoja</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="contact-form complaint-form">
      <fieldset>
        <legend>1. Identificación del consumidor reclamante</legend>
        <label>Nombres y apellidos<input name="name" autoComplete="name" required maxLength={120} /></label>
        <div className="form-columns">
          <label>Tipo de documento
            <select name="docType" defaultValue="DNI">
              <option>DNI</option>
              <option>Carné de extranjería</option>
              <option>Pasaporte</option>
              <option>RUC</option>
            </select>
          </label>
          <label>Número de documento<input name="docNumber" required maxLength={20} /></label>
        </div>
        <label>Domicilio<input name="address" autoComplete="street-address" required maxLength={200} /></label>
        <div className="form-columns">
          <label>Teléfono<input name="phone" type="tel" autoComplete="tel" required maxLength={20} /></label>
          <label>Correo electrónico<input name="email" type="email" autoComplete="email" required maxLength={120} /></label>
        </div>
        <label className="checkbox-label"><input name="minor" type="checkbox" /> Soy menor de edad</label>
        <label>Padre, madre o apoderado (solo si eres menor de edad)<input name="guardian" maxLength={120} /></label>
      </fieldset>

      <fieldset>
        <legend>2. Identificación del bien contratado</legend>
        <div className="form-columns">
          <label>Tipo
            <select name="itemType" defaultValue="Servicio">
              <option>Servicio</option>
              <option>Producto</option>
            </select>
          </label>
          <label>Monto reclamado (S/)<input name="amount" type="number" min="0" step="0.01" /></label>
        </div>
        <label>Tour o servicio
          <select name="service" defaultValue="">
            <option value="">Otro / no aplica</option>
            {tours.map((tour) => <option key={tour.slug} value={tour.title}>{tour.title}</option>)}
          </select>
        </label>
      </fieldset>

      <fieldset>
        <legend>3. Detalle de la reclamación y pedido del consumidor</legend>
        <div className="radio-row">
          <label className="checkbox-label"><input type="radio" name="kind" value="reclamo" defaultChecked /> Reclamo</label>
          <label className="checkbox-label"><input type="radio" name="kind" value="queja" /> Queja</label>
        </div>
        <p className="form-note">
          <strong>Reclamo:</strong> disconformidad relacionada con los productos o servicios.{" "}
          <strong>Queja:</strong> disconformidad no relacionada con los productos o servicios, o malestar respecto a la atención al público.
        </p>
        <label>Detalle<textarea name="detail" rows={5} required maxLength={3000} /></label>
        <label>Pedido<textarea name="request" rows={3} required maxLength={1500} /></label>
      </fieldset>

      <label className="checkbox-label"><input type="checkbox" required /> Declaro que los datos consignados son correctos.</label>
      <p className="form-note">
        La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es
        requisito previo para interponer una denuncia ante el INDECOPI. El proveedor deberá dar respuesta
        al reclamo en un plazo no mayor a quince (15) días hábiles.
      </p>
      <button className="button-primary" type="submit">Generar hoja de reclamación</button>
    </form>
  );
}
