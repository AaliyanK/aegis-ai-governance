"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Bottle } from "@/components/petz/bottle";

const BUNDLES = [
  { id: "1", title: "Buy 1 Bottle", note: "Start with one", bottles: 1, price: 42.99, badge: null },
  { id: "2", title: "Buy 2, Get 1 FREE", note: "3 bottles, $29.00 each", bottles: 3, price: 86.99, badge: "Most Popular" },
  { id: "3", title: "Buy 3, Get 2 FREE", note: "5 bottles, $26.00 each", bottles: 5, price: 129.99, badge: "Free Shipping" },
];

export function BuyBox() {
  const [bundle, setBundle] = useState("2");
  const [subscribe, setSubscribe] = useState(true);
  const [added, setAdded] = useState(false);
  const current = BUNDLES.find((b) => b.id === bundle)!;
  const total = subscribe ? current.price * 0.8 : current.price;

  return (
    <div>
      <div className="space-y-2.5">
        {BUNDLES.map((b) => {
          const active = bundle === b.id;
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => setBundle(b.id)}
              aria-pressed={active}
              className={`relative flex w-full items-center justify-between rounded-lg border px-3 py-3 text-left transition ${
                active ? "border-[#121212] bg-[#EEF8FE] ring-1 ring-[#121212]" : "border-[#121212]/20 bg-white"
              }`}
            >
              {b.badge && (
                <span className="absolute -top-2 right-3 rounded bg-[#4DBAF6] px-2 py-0.5 text-[10px] font-semibold text-white">
                  {b.badge}
                </span>
              )}
              <span className="flex items-center gap-3">
                <span className="flex -space-x-3">
                  {Array.from({ length: Math.min(b.bottles, 3) }).map((_, i) => (
                    <Bottle key={i} className="h-9 w-6" />
                  ))}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-[#121212]">{b.title}</span>
                  <span className="block text-xs text-[#121212]/60">{b.note}</span>
                </span>
              </span>
              <span className="text-sm font-semibold text-[#121212]">${b.price.toFixed(2)}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => setSubscribe((s) => !s)}
        aria-pressed={subscribe}
        className="mt-3 flex w-full items-start gap-3 rounded-lg border-2 border-dashed border-[#121212]/60 px-3 py-2.5 text-left"
      >
        <span
          className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded border ${
            subscribe ? "border-[#121212] bg-[#121212] text-white" : "border-[#121212]/40"
          }`}
        >
          {subscribe && <Check className="size-3.5" />}
        </span>
        <span>
          <span className="block text-sm font-semibold text-[#121212]">Save 20% with automatic refills</span>
          <span className="block text-[11px] text-[#121212]/60">Ships every month. No commitment, cancel anytime.</span>
        </span>
      </button>

      <button
        type="button"
        onClick={() => {
          setAdded(true);
          setTimeout(() => setAdded(false), 2000);
        }}
        className="mt-3 w-full rounded-lg bg-[#4DBAF6] px-6 py-3.5 text-lg font-medium text-white transition hover:bg-[#39a8e6]"
      >
        {added ? "Added to cart" : `$${total.toFixed(2)} · Add to cart`}
      </button>
    </div>
  );
}
