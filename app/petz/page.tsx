import Link from "next/link";
import { Fish, FlaskConical, Heart } from "lucide-react";
import { Bottle } from "@/components/petz/bottle";
import { SectionHeading } from "@/components/petz/chrome";

const PRODUCTS = [
  { name: "Premium Liquid Collagen", blurb: "Skin and coat support, mixed into food.", price: "From $42.99", href: "/petz/liquid-collagen" },
  { name: "Joint Chews", blurb: "Daily mobility support for active dogs.", price: "Coming soon", href: "#" },
  { name: "Calm Drops", blurb: "Gentle everyday support for settled routines.", price: "Coming soon", href: "#" },
];

const STEPS = [
  { icon: Fish, title: "Pick your formula", text: "Wild-caught marine collagen with no chicken, beef or dairy." },
  { icon: FlaskConical, title: "Add to mealtime", text: "One easy liquid serving, dosed by your dog's weight." },
  { icon: Heart, title: "Give it time", text: "Most owners look for changes after a few weeks of daily use." },
];

const REVIEWS = [
  { name: "Sample reviewer A", text: "Easy to mix in and my fussy eater never noticed." },
  { name: "Sample reviewer B", text: "Her coat looks glossier after a couple of months." },
  { name: "Sample reviewer C", text: "Simple routine, and the bottle lasts well." },
];

export default function PetzLanding() {
  return (
    <main>
      <section className="bg-[#F6F9FC]">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="mb-3 text-sm font-semibold text-[#4DBAF6]">★★★★★ Loved by dog owners</p>
            <h1 className="font-heading text-4xl font-medium leading-tight text-[#121212] md:text-5xl">
              Comfortable skin. Happier dogs.
            </h1>
            <p className="mt-4 max-w-md text-[#121212]/65">
              Everyday liquid supplements that support healthy skin and coat, simple enough to become
              part of every mealtime.
            </p>
            <Link
              href="/petz/liquid-collagen"
              className="mt-7 inline-block rounded-lg bg-[#4DBAF6] px-8 py-3.5 text-lg font-medium text-white hover:bg-[#39a8e6]"
            >
              Shop Liquid Collagen
            </Link>
            <p className="mt-4 text-xs text-[#121212]/50">60-day money-back guarantee · Tracked shipping</p>
          </div>
          <div className="flex justify-center">
            <Bottle className="h-80 drop-shadow-2xl" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <SectionHeading title="Shop the range" />
        <div className="grid gap-4 md:grid-cols-3">
          {PRODUCTS.map((p) => (
            <Link
              key={p.name}
              href={p.href}
              className="group overflow-hidden rounded-xl border border-[#121212]/10 transition hover:shadow-lg"
            >
              <div className="flex h-48 items-center justify-center bg-[#F6F9FC]">
                <Bottle className="h-36 transition group-hover:scale-105" />
              </div>
              <div className="p-4">
                <h3 className="font-heading font-medium">{p.name}</h3>
                <p className="mt-1 text-sm text-[#121212]/60">{p.blurb}</p>
                <p className="mt-2 text-sm font-semibold">{p.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#EEF8FE] py-14">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading title="Simple by design" />
          <div className="grid gap-8 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="text-center">
                <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-white">
                  <Icon className="size-5 text-[#4DBAF6]" />
                </div>
                <h3 className="font-heading font-medium">{title}</h3>
                <p className="mt-1 text-sm text-[#121212]/60">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <SectionHeading title="What owners say" sub="Placeholder reviews to show the layout." />
        <div className="grid gap-4 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <figure key={r.name} className="rounded-xl border border-[#121212]/10 p-5">
              <p className="text-sm text-[#F5B301]">★★★★★</p>
              <blockquote className="mt-2 text-sm">&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption className="mt-3 text-xs text-[#121212]/50">{r.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
