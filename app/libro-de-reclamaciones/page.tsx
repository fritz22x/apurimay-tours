import type { Metadata } from "next";
import { ComplaintBookForm } from "@/src/components/ComplaintBookForm";
import { companyInfo } from "@/src/data/company";

export const metadata: Metadata = {
  title: "Libro de reclamaciones",
  description:
    "Libro de reclamaciones virtual de ApuRimay Tours. Registra tu reclamo o queja conforme al Código de Protección y Defensa del Consumidor.",
  alternates: {
    canonical: "/libro-de-reclamaciones",
  },
};

export default function LibroDeReclamacionesPage() {
  return (
    <main className="section-wrap py-10 text-[#193c36] sm:py-14">
      <section className="tone-neutral rounded-[28px] p-6 sm:p-8">
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0961a8]">
          Libro de reclamaciones virtual
        </p>
        <h1 className="mt-3 text-[2.4rem] font-bold leading-[1.02] text-[#123d5b]">
          Hoja de reclamación
        </h1>
        <div className="mt-5 grid gap-2 text-[15px] leading-7 text-[#536d80] sm:grid-cols-2">
          <p><span className="font-semibold text-[#123d5b]">Razón social:</span> {companyInfo.legalName}</p>
          <p><span className="font-semibold text-[#123d5b]">Nombre comercial:</span> {companyInfo.name}</p>
          <p><span className="font-semibold text-[#123d5b]">RUC:</span> {companyInfo.ruc}</p>
          <p><span className="font-semibold text-[#123d5b]">Dirección:</span> {companyInfo.address}</p>
        </div>
        <p className="mt-4 text-[15px] leading-7 text-[#536d80]">
          Conforme al Código de Protección y Defensa del Consumidor, contamos con un
          Libro de Reclamaciones a tu disposición. Completa el formulario, genera tu
          hoja y envíala por correo o WhatsApp. Guarda una copia para tu constancia.
        </p>
      </section>
      <section className="tone-neutral mt-6 rounded-[28px] p-6 sm:p-8">
        <ComplaintBookForm />
      </section>
    </main>
  );
}
