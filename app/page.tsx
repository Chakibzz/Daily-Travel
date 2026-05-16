"use client";

import Image from "next/image";
import Link from "next/link";
import { useCurrency } from "@/components/currency-context";

const cards = [
  { title: "Tassili n'Ajjer", reviews: "5.0 (124 avis)", usd: 1250, tag: "AVENTURE", image: "/upscaled/2e3467b739eb.jpg" },
  { title: "Casbah d'Alger", reviews: "4.9 (86 avis)", usd: 890, tag: "CULTURE", image: "/upscaled/b62cb6f8483e.jpg" },
  { title: "Timgad antique", reviews: "5.0 (52 avis)", usd: 950, tag: "HISTOIRE", image: "/upscaled/0fe489d651c3.jpg" },
];

const testimonials = [
  ["DreamLand Travel a depasse toutes nos attentes. Notre expedition dans le Sahara etait parfaitement organisee.", "Mohamed F.", "VOYAGEUR PASSIONNE"],
  ["L'itineraire sur mesure a Alger nous a permis de decouvrir des lieux que les touristes ratent souvent.", "Yasmine B.", "EXPLORATRICE CULTURELLE"],
  ["Une attention aux details remarquable. Chaque transfert et chaque hotel etaient irreprochables.", "Sofiane K.", "VOYAGEUR PREMIUM"],
] as const;

export default function HomePage() {
  const { formatPrice } = useCurrency();

  return (
    <>
      <section className="relative h-[610px] overflow-hidden md:h-[760px]">
        <Image src="/heroes/home-hero-generated.png" alt="Hero" fill priority sizes="100vw" quality={100} unoptimized className="object-cover" />
        <div className="hero-mask absolute inset-0" />
        <div className="container-max relative mx-auto px-4 pt-36 md:px-10 md:pt-48">
          <h1 className="max-w-[560px] text-[56px] font-bold leading-[58px] text-white">Decouvrez la Magie de l&apos;Algerie</h1>
          <div className="mt-7 max-w-[620px] rounded-xl border border-white/20 bg-white/10 p-3 backdrop-blur-xl">
            <div className="flex flex-col gap-3 sm:flex-row">
              <input className="h-12 w-full flex-1 rounded-md border border-[#d6dce8] bg-white px-4 text-[13px] text-[#404754]" placeholder="Ou allez-vous ?" />
              <Link
                href="/explore"
                className="flex h-12 w-full items-center justify-center rounded-md bg-[#a8c8fe] px-7 text-[13px] font-bold text-white sm:w-auto"
              >
                Explorer les circuits
              </Link>
            </div>
          </div>
          <p className="mt-5 text-[16px] text-white">☆☆☆☆☆ Note 5.0 sur Google</p>
        </div>
      </section>

      <section className="container-max mx-auto bg-[#f3f4fb] px-4 py-14 md:px-10">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-bold tracking-[0.16em] text-[#3f5f8f]">EXPERIENCES SUR MESURE</p>
            <h2 className="mt-1 text-[42px] font-semibold leading-[48px] text-[#005baf]">Destinations selectionnees</h2>
          </div>
          <span className="text-[20px] text-[#005baf]">Voir toutes les destinations →</span>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {cards.map((card) => (
            <article key={card.title} className="overflow-hidden rounded-xl bg-white card-shadow">
              <div className="relative h-[180px]">
                <Image src={card.image} alt={card.title} fill sizes="(max-width:768px) 100vw, 33vw" quality={100} unoptimized className="object-cover" />
                <span className="absolute left-3 top-3 rounded bg-[#005baf] px-2 py-0.5 text-[9px] font-bold text-white">{card.tag}</span>
              </div>
              <div className="p-4">
                <h3 className="text-[34px] font-semibold leading-[40px] text-[#005baf]">{card.title}</h3>
                <p className="mt-1 text-[12px] text-[#404754]">☆ {card.reviews}</p>
                <p className="mt-3 text-[10px] text-[#717785]">A PARTIR DE</p>
                <p className="text-[25px] font-bold text-[#005baf]">{formatPrice(card.usd)}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#0f73cc] py-14">
        <div className="container-max mx-auto grid items-center gap-10 px-4 md:grid-cols-2 md:px-10">
          <div className="relative">
            <Image src="/upscaled/83a4543bcba0.jpg" alt="Voyageur" width={520} height={420} quality={100} className="w-full rounded-2xl" />
            <div className="absolute bottom-[-18px] right-6 rounded-lg bg-[#3f5f8f] px-6 py-4 text-white">
              <p className="text-[42px] leading-none">5.0</p>
              <p className="text-[10px] tracking-widest">NOTE GOOGLE</p>
            </div>
          </div>
          <div className="text-white">
            <p className="text-[10px] font-bold tracking-[0.16em]">EXCELLENCE INEGALEE</p>
            <h2 className="mt-2 text-[48px] font-semibold leading-[54px]">Nous construisons votre voyage de reve avec precision</h2>
            <div className="mt-6 space-y-5 text-[16px]">
              <p><strong>Conseils d&apos;experts</strong><br/>Nos experts locaux revelent les joyaux caches de l&apos;Algerie.</p>
              <p><strong>Itineraires personnalises</strong><br/>Chaque voyage est adapte a votre style et vos attentes.</p>
              <p><strong>Service 5 etoiles</strong><br/>Une note Google 5.0 constante pour notre exigence de qualite.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-max mx-auto px-4 py-14 md:px-10">
        <div className="text-center">
          <p className="text-[10px] font-bold tracking-[0.16em] text-[#3f5f8f]">TEMOIGNAGES</p>
          <h2 className="mt-1 text-[42px] font-semibold text-[#005baf]">Les voix des explorateurs modernes</h2>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {testimonials.map(([quote, name, role]) => (
            <article key={name} className="rounded-xl border border-[#ebedf8] bg-white p-5">
              <p className="text-[12px] text-[#404754]">&quot;{quote}&quot;</p>
              <p className="mt-5 text-[19px] font-semibold text-[#005baf]">{name}</p>
              <p className="text-[10px] text-[#717785]">{role}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-max mx-auto px-4 pb-14 md:px-10">
        <div className="rounded-2xl bg-[#3f5f8f] p-6 text-white shadow-xl md:flex md:items-center md:justify-between">
          <div>
            <h3 className="text-[42px] font-semibold">Pret a planifier votre voyage ?</h3>
            <p className="text-[14px] text-white/90">Parlez a nos conseillers pour recevoir un devis personnalise.</p>
          </div>
          <div className="mt-4 flex flex-wrap gap-3 md:mt-0">
            <a
              href="mailto:ayari897@gmail.com"
              className="rounded-lg bg-white px-5 py-3 text-[13px] font-bold text-[#005baf]"
            >
              Email
            </a>
            <a
              href="https://wa.me/213557010838?text=Bonjour%2C%20je%20souhaite%20obtenir%20des%20informations%20concernant%20vos%20offres%20de%20voyage."
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-[#005baf] px-5 py-3 text-[13px] font-bold text-white"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
