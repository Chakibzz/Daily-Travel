"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CurrencyCode, useCurrency } from "@/components/currency-context";

const links = [
  { href: "/", label: "Destinations" },
  { href: "/explore", label: "Voyages organises" },
  { href: "/about", label: "A propos" },
  { href: "/contact", label: "Contact" },
  { href: "/visa", label: "Services Visa" },
];

export function Navbar() {
  const pathname = usePathname();
  const { currency, setCurrency } = useCurrency();

  return (
    <header className="fixed top-0 z-[80] w-full border-b border-[#dfe4ef] bg-[#f9f9ff]/95 backdrop-blur">
      <nav className="container-max mx-auto flex h-14 items-center justify-between px-4 md:h-12 md:px-10">
        <Link href="/" className="text-[20px] font-bold leading-none text-[#005baf] md:text-[24px]">
          DreamLand Travel
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={active ? "border-b border-[#3f5f8f] pb-0.5 text-[12px] font-bold text-[#3f5f8f]" : "text-[12px] text-[#3f4a5e] hover:text-[#005baf]"}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            className="rounded-md border border-[#c0c6d6] bg-white px-2 py-1 text-[11px]"
            aria-label="Choisir la devise"
          >
            <option value="EUR">EUR</option>
            <option value="USD">USD</option>
            <option value="DZD">DZD</option>
            <option value="GBP">GBP</option>
          </select>
          <button className="rounded-md bg-[#3f5f8f] px-4 py-1.5 text-[12px] font-bold text-white">Reserver</button>
        </div>

        <details className="relative z-[90] md:hidden">
          <summary className="inline-flex h-9 w-9 cursor-pointer list-none touch-manipulation items-center justify-center rounded-md border border-[#c0c6d6] bg-white text-[#005baf] [&::-webkit-details-marker]:hidden">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </summary>

          <div className="fixed left-0 right-0 top-14 z-[85] border-t border-[#dfe4ef] bg-white px-4 pb-4 pt-3 shadow-lg">
            <div className="space-y-2">
              {links.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block rounded-md px-3 py-2 text-[13px] ${active ? "bg-[#eaf1ff] font-bold text-[#005baf]" : "text-[#3f4a5e]"}`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <div className="mt-3 flex items-center gap-2">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="rounded-md border border-[#c0c6d6] bg-white px-2 py-2 text-[12px]"
                aria-label="Choisir la devise"
              >
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
                <option value="DZD">DZD</option>
                <option value="GBP">GBP</option>
              </select>
              <button className="rounded-md bg-[#3f5f8f] px-4 py-2 text-[12px] font-bold text-white">Reserver</button>
            </div>
          </div>
        </details>
      </nav>
    </header>
  );
}
