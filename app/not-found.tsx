import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página no encontrada",
  description: "La página que buscas no existe o cambió de dirección.",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main className="section-wrap py-10 text-[#193c36] sm:py-14">
      <section className="tone-neutral rounded-[28px] p-6 sm:p-8">
        <p className="eyebrow">ERROR 404</p>
        <h1 className="mt-3 text-[2.4rem] font-bold leading-[1.05] text-[#123d5b]">No encontramos esta página</h1>
        <p className="mt-4 max-w-2xl text-[16px] leading-8 text-[#536d80]">Puede que el enlace haya cambiado. Sigue explorando Apurímac desde aquí:</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/tours" className="button-primary">Ver tours en Apurímac</Link>
          <Link href="/taxi-vip" className="button-soft">Taxi en Abancay</Link>
          <Link href="/hoteles" className="button-soft">Hoteles en Abancay</Link>
          <Link href="/" className="button-soft">Ir al inicio</Link>
        </div>
      </section>
    </main>
  );
}
