"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useCurrency } from "@/components/currency-context";

type Circuit = {
  title: string;
  usd: number;
  rating: number;
  image: string;
  region: "Sahara" | "Cote" | "Montagne" | "International";
  durationDays: number;
};

const circuits: Circuit[] = [
  { title: "Trek nomade Tassili", usd: 1240, rating: 5.0, image: "/upscaled/0a6dd3153ea8.jpg", region: "Sahara", durationDays: 7 },
  { title: "Villa cote turquoise", usd: 850, rating: 4.9, image: "/upscaled/4fb5dbd22e92.jpg", region: "Cote", durationDays: 5 },
  { title: "Grand circuit europeen", usd: 2400, rating: 4.8, image: "/upscaled/f8778c920608.jpg", region: "International", durationDays: 10 },
  { title: "Pics enneiges du Djurdjura", usd: 650, rating: 4.7, image: "/upscaled/fdbee6c4312d.jpg", region: "Montagne", durationDays: 4 },
  { title: "Camp premium du Sahara", usd: 980, rating: 4.9, image: "/upscaled/2e3467b739eb.jpg", region: "Sahara", durationDays: 3 },
  { title: "Escapade culturelle a Alger", usd: 740, rating: 4.8, image: "/upscaled/b62cb6f8483e.jpg", region: "Cote", durationDays: 2 },
  { title: "Route du patrimoine romain", usd: 1120, rating: 4.9, image: "/upscaled/0fe489d651c3.jpg", region: "Montagne", durationDays: 6 },
  { title: "Semaine luxe en Mediterranee", usd: 1650, rating: 5.0, image: "/upscaled/31df43bda50b.jpg", region: "Cote", durationDays: 8 },
  { title: "Egypte Decouverte", usd: 990, rating: 4.8, image: "/upscaled/a173fa19aae4.jpg", region: "International", durationDays: 6 },
  { title: "Turquie Classique", usd: 1080, rating: 4.8, image: "/upscaled/d5178bc52af5.jpg", region: "International", durationDays: 7 },
  { title: "Circuit culturel Cuba", usd: 1320, rating: 4.7, image: "/upscaled/ab90d4c35f6f.jpg", region: "International", durationDays: 8 },
  { title: "Jordanie Horizon", usd: 1190, rating: 4.8, image: "/upscaled/4fb5dbd22e92.jpg", region: "International", durationDays: 6 },
  { title: "Azerbaidjan express", usd: 860, rating: 4.6, image: "/upscaled/f8778c920608.jpg", region: "International", durationDays: 5 },
  { title: "Oman Authentic", usd: 1010, rating: 4.7, image: "/upscaled/2e3467b739eb.jpg", region: "International", durationDays: 6 },
  { title: "Thailande Colors", usd: 1490, rating: 4.9, image: "/upscaled/31df43bda50b.jpg", region: "International", durationDays: 10 },
  { title: "Cambodge Heritage", usd: 940, rating: 4.7, image: "/upscaled/0a6dd3153ea8.jpg", region: "International", durationDays: 7 },
  { title: "Escale premium Qatar", usd: 790, rating: 4.6, image: "/upscaled/b62cb6f8483e.jpg", region: "International", durationDays: 4 },
  { title: "Safari decouverte Tanzanie", usd: 1710, rating: 4.9, image: "/upscaled/fdbee6c4312d.jpg", region: "International", durationDays: 9 },
  { title: "Escapade urbaine Bahrein", usd: 820, rating: 4.6, image: "/upscaled/87ee7e59e75b.jpg", region: "International", durationDays: 4 },
  { title: "Vietnam Panorama", usd: 1380, rating: 4.8, image: "/upscaled/83a4543bcba0.jpg", region: "International", durationDays: 9 },
  { title: "Escapade Indonesie", usd: 1580, rating: 4.9, image: "/upscaled/6159bcff413e.jpg", region: "International", durationDays: 10 },
];

export default function ExplorePage() {
  const { formatPrice } = useCurrency();
  const [region, setRegion] = useState<string>("Tous");
  const [maxBudget, setMaxBudget] = useState(2500);
  const [duration, setDuration] = useState<string>("Tous");

  const filtered = useMemo(() => {
    return circuits.filter((c) => {
      const regionOk = region === "Tous" || c.region === region;
      const budgetOk = c.usd <= maxBudget;
      const durationOk =
        duration === "Tous" ||
        (duration === "1-3" && c.durationDays <= 3) ||
        (duration === "4-7" && c.durationDays >= 4 && c.durationDays <= 7) ||
        (duration === "8+" && c.durationDays >= 8);
      return regionOk && budgetOk && durationOk;
    });
  }, [region, maxBudget, duration]);

  return (
    <>
      <header className="relative h-[300px] overflow-hidden">
        <Image src="/heroes/explore-hero-generated.png" alt="Explore" fill sizes="100vw" quality={100} unoptimized className="object-cover" />
        <div className="bg-hero-gradient absolute inset-0" />
        <div className="container-max relative mx-auto px-4 pt-24 md:px-10">
          <h1 className="max-w-xl text-[56px] font-bold leading-[58px] text-white">Voyages organises</h1>
          <p className="mt-2 max-w-lg text-[14px] text-white/90">Decouvrez nos programmes organises pour voyager avec confort et serenite.</p>
        </div>
      </header>

      <section className="container-max mx-auto grid gap-6 px-4 py-6 md:grid-cols-4 md:px-10">
        <aside className="rounded-xl bg-white p-4 shadow-sm md:col-span-1">
          <h3 className="text-[30px] font-semibold text-[#005baf]">Filtrer les voyages</h3>

          <div className="mt-4">
            <label className="text-[11px] font-bold text-[#717785]">Zone</label>
            <select className="mt-1 w-full rounded-md border border-[#c0c6d6] px-2 py-2 text-[12px]" value={region} onChange={(e) => setRegion(e.target.value)}>
              <option>Tous</option>
              <option>Sahara</option>
              <option>Cote</option>
              <option>Montagne</option>
              <option>International</option>
            </select>
          </div>

          <div className="mt-4">
            <label className="text-[11px] font-bold text-[#717785]">Budget max (USD): {maxBudget}</label>
            <input type="range" min={500} max={2500} step={50} value={maxBudget} onChange={(e) => setMaxBudget(Number(e.target.value))} className="mt-1 w-full" />
          </div>

          <div className="mt-4">
            <label className="text-[11px] font-bold text-[#717785]">Duree</label>
            <select className="mt-1 w-full rounded-md border border-[#c0c6d6] px-2 py-2 text-[12px]" value={duration} onChange={(e) => setDuration(e.target.value)}>
              <option>Tous</option>
              <option value="1-3">1-3 jours</option>
              <option value="4-7">4-7 jours</option>
              <option value="8+">8+ jours</option>
            </select>
          </div>
        </aside>

        <div className="md:col-span-3">
          <div className="mb-4 flex items-center justify-between text-[12px] text-[#404754]"><span>{filtered.length} circuits affiches</span><span>Trier : popularite</span></div>
          <div className="grid gap-4 md:grid-cols-2">
            {filtered.map((c) => (
              <article key={c.title} className="overflow-hidden rounded-xl bg-white shadow-sm">
                <div className="relative h-[150px]">
                  <Image src={c.image} alt={c.title} fill sizes="(max-width:768px) 100vw, 50vw" quality={100} unoptimized className="object-cover" />
                </div>
                <div className="p-4">
                  <h4 className="text-[26px] font-semibold text-[#005baf]">{c.title}</h4>
                  <p className="text-[12px] text-[#404754]">★ {c.rating.toFixed(1)} · {c.durationDays} jours</p>
                  <p className="mt-2 text-[10px] text-[#717785]">A PARTIR DE</p>
                  <p className="text-[20px] font-bold text-[#005baf]">{formatPrice(c.usd)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0f73cc] py-14 text-center text-white">
        <h2 className="text-[56px] font-bold">Ne manquez pas le voyage</h2>
        <p className="mt-2 text-[14px]">Abonnez-vous pour recevoir nos offres exclusives et nos expeditions prestige.</p>
      </section>
    </>
  );
}
