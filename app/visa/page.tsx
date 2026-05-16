"use client";

import Image from "next/image";
import Link from "next/link";

const visas = [
  {
    name: "Visa Chine",
    image: "/upscaled/a173fa19aae4.jpg",
    process: ["Analyse du profil", "Checklist personnalisee", "Depot accompagne"],
    subject: "Renseignement sur visa Chine",
  },
  {
    name: "Visa touristique Canada",
    image: "/upscaled/ab90d4c35f6f.jpg",
    process: ["Verification documents", "Correction du dossier", "Suivi jusqu'a validation"],
    subject: "Renseignement sur visa Canada",
  },
  {
    name: "Visa touristique Royaume-Uni",
    image: "/upscaled/d5178bc52af5.jpg",
    process: ["Pre-evaluation", "Preparation formulaire", "Assistance complete"],
    subject: "Renseignement sur visa Royaume-Uni",
  },
] as const;

export default function VisaPage() {
  return (
    <>
      <section className="relative h-[360px] overflow-hidden">
        <Image src="/heroes/visa-hero-generated.png" alt="Visa" fill sizes="100vw" quality={100} unoptimized className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#181c23]/60 to-transparent" />
        <div className="container-max relative mx-auto px-4 pt-20 md:px-10">
          <h1 className="max-w-[620px] text-[56px] font-bold leading-[58px] text-white">Simplifiez vos voyages avec une assistance visa experte</h1>
          <p className="mt-2 max-w-[620px] text-[13px] text-white/90">Un accompagnement professionnel pour des demandes de visa sans stress.</p>
        </div>
      </section>

      <section className="container-max mx-auto px-4 py-10 md:px-10">
        <article className="mb-6 rounded-xl bg-white p-5 shadow-sm">
          <h2 className="text-[28px] font-semibold text-[#005baf]">Voyagez sans stress avec DreamLand Travel</h2>
          <p className="mt-3 text-[14px] text-[#404754]">Obtenez votre E-Visa facilement vers plusieurs destinations.</p>
          <p className="mt-2 text-[14px] text-[#404754]">Egypte, Turquie, Cuba, Jordanie, Azerbaidjan, Oman, Thailande, Cambodge, Qatar, Tanzanie, Bahrein, Vietnam, Indonesie.</p>
          <div className="mt-3 text-[14px] text-[#404754]">
            <p className="font-bold text-[#005baf]">Pourquoi nous choisir ?</p>
            <ul className="mt-1 list-disc pl-5">
              <li>Traitement rapide</li>
              <li>Service securise</li>
              <li>Assistance complete</li>
            </ul>
          </div>
          <Link
            href={`/contact?subject=${encodeURIComponent("Renseignement E-Visa multi-destinations")}`}
            className="mt-4 inline-block rounded-md border border-[#005baf] px-5 py-2 text-[12px] font-bold text-[#005baf]"
          >
            Demander des infos
          </Link>
        </article>
        <h2 className="text-center text-[42px] font-semibold text-[#005baf]">Solutions visa sur mesure</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {visas.map((visa) => (
            <article key={visa.name} className="overflow-hidden rounded-xl border border-[#e0e2ec] bg-white p-3">
              <div className="relative h-[130px] overflow-hidden rounded-lg">
                <Image src={visa.image} alt={visa.name} fill sizes="(max-width:768px) 100vw, 33vw" quality={100} unoptimized className="object-cover" />
              </div>
              <h3 className="mt-3 text-[30px] font-semibold text-[#005baf]">{visa.name}</h3>
              <div className="mt-3 rounded-lg bg-[#f1f3fe] p-3 text-[12px] text-[#404754]">
                <p className="font-bold text-[#005baf]">Processus:</p>
                <ol className="mt-1 list-decimal pl-4">
                  {visa.process.map((step) => <li key={step}>{step}</li>)}
                </ol>
              </div>
              <Link
                href={`/contact?subject=${encodeURIComponent(visa.subject)}`}
                className="mt-3 block w-full rounded-md border border-[#005baf] py-2 text-center text-[12px] font-bold text-[#005baf]"
              >
                Demander des infos
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="container-max mx-auto px-4 pb-14 md:px-10">
        <h2 className="text-[38px] font-semibold text-[#005baf]">Notre processus fluide</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          <div className="rounded-xl bg-[#f1f3fe] p-4"><p className="text-[42px] font-bold text-[#a8c8fe]">01</p><p className="text-[30px] font-semibold text-[#005baf]">Consultation</p></div>
          <div className="rounded-xl bg-[#005baf] p-4 text-white"><p className="text-[42px] font-bold text-white/30">02</p><p className="text-[30px] font-semibold">Preparation</p></div>
          <div className="rounded-xl bg-[#f1f3fe] p-4"><p className="text-[42px] font-bold text-[#a8c8fe]">03</p><p className="text-[30px] font-semibold text-[#005baf]">Verification</p></div>
          <div className="rounded-xl bg-[#3f5f8f] p-4 text-white"><p className="text-[42px] font-bold text-white/30">04</p><p className="text-[30px] font-semibold">Validation</p></div>
        </div>
      </section>
    </>
  );
}
