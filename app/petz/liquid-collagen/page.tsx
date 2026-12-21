import type { Metadata } from "next";
import { Check, FlaskConical, ShieldCheck, Target } from "lucide-react";
import { Bottle } from "@/components/petz/bottle";
import { BuyBox } from "@/components/petz/buy-box";
import { SectionHeading } from "@/components/petz/chrome";

export const metadata: Metadata = {
  title: "Liquid Collagen for Dogs | Healthy Petz",
  description: "Marine collagen, UC-II, omega 3 and vitamin C in an easy liquid for dogs.",
};

const CALLOUTS = [
  { icon: ShieldCheck, text: "Supports Skin Health" },
  { icon: Target, text: "Daily Coat Support" },
  { icon: FlaskConical, text: "Vet Informed Formula" },
];

const THUMBS = ["Formula", "Ingredients", "How to use", "Dosing", "Quality", "Guarantee", "Reviews", "FAQ"];

const BULLETS = [
  "Supports healthy skin and a comfortable coat",
  "Easy liquid, mixed into food once a day",
  "Marine sourced, no chicken, beef or dairy",
];

const RESULTS = [
  { title: "Itchy, restless dogs", text: "Owners tell us the daily routine is easy to stick with. (Placeholder story)" },
  { title: "Dull, thinning coats", text: "Many look for a glossier coat after a few weeks. (Placeholder story)" },
  { title: "Fussy eaters", text: "The liquid mixes in without changing mealtime. (Placeholder story)" },
];

const INGREDIENTS = [
  ["Hydrolyzed marine collagen (Types I and III)", "900 mg"],
  ["UC-II undenatured Type II collagen", "40 mg"],
  ["Omega 3", "400 mg"],
  ["Vitamin C", "50 mg"],
];

const DOSING = [
  ["Under 25 lb", "1 mL daily", "About 2 months"],
  ["25 to 75 lb", "2 mL daily", "About 1 month"],
  ["Over 75 lb", "3 mL daily", "About 3 weeks"],
];

const FAQS = [
  ["How long until I see a difference?", "Every dog is different. Many owners look for changes after 2 to 3 weeks and give it 6 to 8 weeks for a fair trial."],
  ["Can I give it alongside medication?", "Speak to your vet before combining any supplement with medication, and never change medication without their advice."],
  ["Will my dog eat it?", "It is designed to be mixed into regular food. Most dogs accept it without fuss."],
  ["Is it suitable for puppies?", "Ask your vet first for dogs under 12 months or those with ongoing health conditions."],
  ["What if it does not work for us?", "You are covered by our 60-day money-back guarantee. Just email us."],
];

export default function LiquidCollagenPage() {
  return (
    <main>
      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-8 md:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="relative grid aspect-[4/3] grid-cols-[1.4fr_1fr] items-center gap-4 overflow-hidden rounded-lg bg-[#F6F9FC] p-6">
            <div className="absolute -left-14 top-6 w-52 -rotate-45 bg-[#BFE5FB] py-1.5 text-center text-[10px] font-semibold text-[#2b7fb0]">
              Same Product, New Design
            </div>
            <div className="flex justify-center">
              <Bottle className="h-56 drop-shadow-xl md:h-72" />
            </div>
            <div className="space-y-3">
              {CALLOUTS.map(({ icon: Icon, text }) => (
                <div key={text} className="rounded-lg bg-[#E4F3FD] p-3">
                  <Icon className="mb-1.5 size-5 text-[#121212]" />
                  <p className="font-heading text-sm font-medium leading-tight">{text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {THUMBS.map((t, i) => (
              <div
                key={t}
                className={`flex aspect-square items-center justify-center rounded-md border bg-[#F6F9FC] text-center text-[11px] font-medium ${
                  i === 0 ? "border-[#121212]" : "border-transparent"
                }`}
              >
                {t}
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="flex items-center gap-1.5 text-sm">
            <span className="text-[#F5B301]">★★★★★</span>
            <span className="font-semibold">Sample rating</span>
            <span className="text-[#121212]/60">| placeholder reviews</span>
          </p>
          <h1 className="font-heading mt-2 text-3xl font-medium text-[#121212]">
            Healthy Petz Premium Liquid Collagen
          </h1>
          <ul className="mt-3 space-y-1 text-sm">
            {BULLETS.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <Check className="size-4 text-[#121212]" /> {b}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-2 text-[11px] text-[#121212]/70">
            <span className="rounded-full border border-[#121212]/15 px-3 py-1">Ships in 1 to 2 days</span>
            <span className="rounded-full border border-[#121212]/15 px-3 py-1">Tracked shipping</span>
          </div>
          <div className="mt-5">
            <BuyBox />
          </div>
          <div className="mt-5">
            <p className="text-sm font-semibold">60-day money-back guarantee</p>
            <p className="mt-1 text-sm text-[#121212]/60">
              Try it with your dog. If you are not happy, email us for a refund.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <SectionHeading title="Real results from real dog owners." sub="Placeholder stories to show the layout. Swap in verified customer reviews." />
        <div className="grid gap-4 md:grid-cols-3">
          {RESULTS.map((r) => (
            <div key={r.title} className="overflow-hidden rounded-xl border border-[#121212]/10">
              <div className="aspect-[4/3] bg-[#F6F9FC]" />
              <div className="p-4">
                <h3 className="font-heading font-medium">{r.title}</h3>
                <p className="mt-1 text-sm text-[#121212]/60">{r.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#F6F9FC] py-14">
        <div className="mx-auto max-w-3xl px-5">
          <SectionHeading title="What's inside" sub="Per daily serving (2 mL)." />
          <table className="w-full text-sm">
            <tbody>
              {INGREDIENTS.map(([n, a]) => (
                <tr key={n} className="border-b border-[#121212]/10">
                  <td className="py-3">{n}</td>
                  <td className="py-3 text-right font-semibold">{a}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14">
        <SectionHeading title="How much to give" sub="Mix into food once daily." />
        <div className="grid gap-3 sm:grid-cols-3">
          {DOSING.map(([w, d, l]) => (
            <div key={w} className="rounded-lg border border-[#121212]/15 p-4 text-center">
              <p className="font-heading text-lg font-medium">{w}</p>
              <p className="mt-1 text-sm font-semibold text-[#4DBAF6]">{d}</p>
              <p className="text-xs text-[#121212]/60">{l} per bottle</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 pb-16">
        <SectionHeading title="Frequently asked questions" />
        <div className="divide-y divide-[#121212]/15 border-y border-[#121212]/15">
          {FAQS.map(([q, a]) => (
            <details key={q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                {q}
                <span className="text-xl text-[#4DBAF6] transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-[#121212]/65">{a}</p>
            </details>
          ))}
        </div>
        <p className="mt-6 text-xs text-[#121212]/50">
          These statements have not been evaluated by a regulator. This product is a supplement and is
          not intended to diagnose, treat or cure any condition.
        </p>
      </section>
    </main>
  );
}
