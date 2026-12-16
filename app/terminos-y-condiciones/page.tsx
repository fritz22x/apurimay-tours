import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description:
    "Consulta las condiciones generales de reserva, cambios y coordinación de tours en ApuRimay Tours.",
  alternates: {
    canonical: "/terminos-y-condiciones",
  },
};

export default function TerminosPage() {
  return (
    <main className="section-wrap py-10 text-[#193c36] sm:py-14">
      <section className="tone-neutral rounded-[28px] p-6 sm:p-8">
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0961a8]">
          Términos y condiciones
        </p>
        <h1 className="mt-3 text-[2.4rem] font-bold leading-[1.02] text-[#123d5b]">
          Condiciones generales de reserva
        </h1>
        <div className="mt-6 space-y-6 text-[16px] leading-8 text-[#536d80]">
          <div>
            <h2 className="text-[1.25rem] font-bold text-[#123d5b]">1. Reservas</h2>
            <p>Las reservas se confirman según disponibilidad y coordinación previa por nuestros canales oficiales. La reserva queda confirmada cuando te enviamos la confirmación con fecha, horario, punto de salida y servicios incluidos.</p>
          </div>
          <div>
            <h2 className="text-[1.25rem] font-bold text-[#123d5b]">2. Pagos</h2>
            <p>El precio, la forma de pago y el adelanto (si corresponde) se informan antes de confirmar. Recomendamos confirmar estos datos por escrito antes de pagar.</p>
          </div>
          <div>
            <h2 className="text-[1.25rem] font-bold text-[#123d5b]">3. Cambios y cancelaciones</h2>
            <p>Cualquier cambio o cancelación debe coordinarse directamente por nuestros canales oficiales con la mayor anticipación posible. Las condiciones aplicables se informan al momento de la reserva.</p>
          </div>
          <div>
            <h2 className="text-[1.25rem] font-bold text-[#123d5b]">4. Itinerario</h2>
            <p>El itinerario puede ajustarse por clima, seguridad, estado de los accesos o razones operativas justificadas. Si ocurre, te informaremos y buscaremos la mejor alternativa.</p>
          </div>
          <div>
            <h2 className="text-[1.25rem] font-bold text-[#123d5b]">5. Responsabilidades del viajero</h2>
            <p>Llegar puntual al punto de salida, seguir las indicaciones del guía, informar sobre condiciones de salud relevantes y llevar documento de identidad, ropa y equipo adecuados al recorrido.</p>
          </div>
          <div>
            <h2 className="text-[1.25rem] font-bold text-[#123d5b]">6. Reclamos</h2>
            <p>Puedes registrar un reclamo o una queja en nuestro <Link className="font-semibold text-[#123d5b] underline" href="/libro-de-reclamaciones">Libro de Reclamaciones virtual</Link>. Responderemos en un plazo máximo de 15 días hábiles.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
