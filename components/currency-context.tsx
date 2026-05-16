"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

export type CurrencyCode = "EUR" | "USD" | "DZD" | "GBP";

type CurrencyContextValue = {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (usdAmount: number) => string;
};

const rates: Record<CurrencyCode, number> = {
  USD: 1,
  EUR: 0.92,
  DZD: 134.5,
  GBP: 0.79,
};

const currencyLocales: Record<CurrencyCode, string> = {
  USD: "en-US",
  EUR: "fr-FR",
  DZD: "fr-DZ",
  GBP: "en-GB",
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

function getInitialCurrency(): CurrencyCode {
  if (typeof window === "undefined") return "EUR";
  const saved = localStorage.getItem("dreamland_currency") as CurrencyCode | null;
  if (saved && rates[saved]) return saved;
  return "EUR";
}

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>(getInitialCurrency);

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
    if (typeof window !== "undefined") {
      localStorage.setItem("dreamland_currency", code);
    }
  };

  const formatPrice = useCallback((usdAmount: number) => {
    const amount = usdAmount * rates[currency];
    return new Intl.NumberFormat(currencyLocales[currency], {
      style: "currency",
      currency,
      maximumFractionDigits: currency === "DZD" ? 0 : 2,
    }).format(amount);
  }, [currency]);

  const value = useMemo(() => ({ currency, setCurrency, formatPrice }), [currency, formatPrice]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used within CurrencyProvider");
  return ctx;
}
