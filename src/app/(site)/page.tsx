import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Check, Layers, Phone, ShieldCheck, Target, TestTube } from "lucide-react";

import { Chromatogram } from "@/components/home/Chromatogram";
import { CategoryCard } from "@/components/products/CategoryCard";
import { ProductImage } from "@/components/products/ProductImage";
import { EmptyCatalogue } from "@/components/products/EmptyCatalogue";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { company, primaryPhone } from "@/config/company";
import { featuredSafetyCan, howToOrder, trustPoints, whoWeAre } from "@/config/home";
import { getCatalog } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";


const TRUST_ICONS = { tube: TestTube, target: Target, badge: BadgeCheck, layers: Layers } as const;

export default async function HomePage() {
  const { categories, products } = await getCatalog();
  const SHOWCASE = ["blue-screw-cap-red-ptfe-red-silicone-septa-bonded-pre-slit", "nylon-syringe-filter-25-mm-0-45-um", "hplc-amber-glass-screw-type-vials-with-patch", "peek-tubing-i-d-0-5-mm-o-d-1-16", "agilent-type-suction-filters", "conical-flasks"];
  const showcase = SHOWCASE.flatMap((id) => products.find((p) => p.id === id) ?? []);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#f4f7fa]">
        <Container className="relative pb-8 pt-10 sm:pb-10 sm:pt-14">
          <h1 className="max-w-5xl text-balance text-[2.3rem] font-semibold leading-[1.05] sm:text-5xl lg:text-[3.75rem]">
            Everything your chromatography lab consumes.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            HPLC and GC vials, caps and septa, syringe filters, PEEK fittings, glassware and lab safety products. Made and supplied from Vadodara, Gujarat.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/products" size="lg">
              Browse products <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
            <ButtonLink href="/enquiry" size="lg" variant="outline">
              Request a quote
            </ButtonLink>
            <ButtonLink href={whatsappLink("Hello Shree Pure Chem, I have an enquiry.")} size="lg" variant="whatsapp">
              <WhatsAppIcon className="size-5" /> WhatsApp us
            </ButtonLink>
          </div>
          <Chromatogram categories={categories} />
        </Container>
      </section>

      {/* Trust strip (catalogue facts only) */}
      <section aria-label="Highlights" className="border-y border-slate-100 bg-white">
        <ul className="mx-auto grid max-w-7xl grid-cols-1 gap-px bg-slate-100 sm:grid-cols-2 lg:grid-cols-4">
          {trustPoints.map((t, i) => {
            const Icon = TRUST_ICONS[t.icon];
            return (
              <li key={t.text} className="flex items-center gap-3 bg-white px-4 py-4 sm:px-6 sm:py-5">
                <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${i % 2 ? "bg-leaf-50 text-leaf-700" : "bg-brand-50 text-brand-700"}`}>
                  <Icon aria-hidden className="size-5" />
                </span>
                <span className="text-sm font-semibold text-ink">{t.text}</span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Categories */}
      <section className="py-14 sm:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
             
              title="Product categories"
              description="Everything your chromatography and QC lab consumes — from sample vials to glassware."
            />
            <Link href="/products" className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-semibold text-brand-700 hover:underline">
              View all products <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          {categories.length > 0 ? (
            <ul className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-3 md:gap-5">
              {categories.map((c) => (
                <li key={c.id}>
                  <CategoryCard category={c} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-8">
              <EmptyCatalogue />
            </div>
          )}
        </Container>
      </section>

      {/* Who we are */}
      <section id="about" className="scroll-mt-24 bg-slate-50 py-14 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            {showcase.length >= 6 ? (
              <ul className="grid grid-cols-3 gap-3 sm:gap-4">
                {showcase.map((p) => (
                  <li key={p.id} className="overflow-hidden rounded-2xl shadow-card">
                    <ProductImage image={p.image} className="aspect-square" sizes="(min-width: 1024px) 14vw, 30vw" />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="relative grid aspect-[16/10] place-items-center overflow-hidden rounded-3xl bg-gradient-to-br from-brand-50 via-white to-leaf-50 shadow-card ring-1 ring-slate-100">
                <div aria-hidden className="hex-pattern absolute inset-0" />
                <div className="relative text-center">
                  <Image src="/images/logo-512.png" alt="Shree Pure Chem logo" width={180} height={180} className="mx-auto w-36 sm:w-44" />
                  <p className="mt-4 font-display text-lg font-semibold text-ink">“{company.tagline}”</p>
                </div>
              </div>
            )}
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading title="Chromatography & analytical lab consumables, under one roof" />
            <p className="mt-4 leading-relaxed text-slate-600 sm:text-lg">{whoWeAre}</p>
            <p className="mt-6 text-sm font-semibold text-ink">We manufacture</p>
            <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              {company.manufactures.map((m) => (
                <li key={m} className="flex gap-2">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-leaf-600" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
            <ButtonLink href="/contact" variant="outline" className="mt-8">
              Contact us <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Featured: safety can */}
      <section className="py-14 sm:py-20">
        <Container>
          <div className="overflow-hidden rounded-3xl brand-gradient p-6 text-white sm:p-10 lg:p-14">
            <div className="grid gap-8 lg:grid-cols-5 lg:gap-10">
              <div className="lg:col-span-2">
                <p className="flex items-center gap-2 text-sm font-semibold text-leaf-300"><ShieldCheck aria-hidden className="size-4" /> Featured lab safety product</p>
                <h2 className="mt-3 text-2xl font-semibold !text-white sm:text-3xl">{featuredSafetyCan.title}</h2>
                <p className="mt-4 leading-relaxed text-brand-50">{featuredSafetyCan.summary}</p>
                <ButtonLink href="/enquiry" variant="light" size="lg" className="mt-7">
                  Enquire now <ArrowRight aria-hidden className="size-4" />
                </ButtonLink>
              </div>
              <ul className="grid gap-3 text-sm sm:grid-cols-2 lg:col-span-3">
                {featuredSafetyCan.points.map((point) => (
                  <li key={point} className="flex gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-leaf-300" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* How to order */}
      <section className="bg-slate-50 py-14 sm:py-20">
        <Container>
          <SectionHeading align="center" title="Get a quotation in three simple steps" />
          <ol className="mt-10 grid gap-4 sm:grid-cols-3 sm:gap-5">
            {howToOrder.map((step, i) => (
              <li key={step.title} className="rounded-2xl bg-white p-6 shadow-card">
                <span className="font-display text-3xl font-semibold text-brand-200">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-14 sm:py-20">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-ink p-8 text-center sm:p-14">
            <div aria-hidden className="hex-pattern absolute inset-0 opacity-60" />
            <div className="relative">
              <h2 className="text-2xl font-semibold !text-white sm:text-3xl">Send your orders, queries or quotation requests</h2>
              <p className="mx-auto mt-3 max-w-xl text-slate-300">Tell us what your lab needs — our team will get back to you.</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink href="/enquiry" variant="light" size="lg">
                  Request a Quote
                </ButtonLink>
                <ButtonLink href={`tel:${primaryPhone.tel}`} size="lg" variant="outline-light">
                  <Phone aria-hidden className="size-4" /> {primaryPhone.display}
                </ButtonLink>
                <ButtonLink href={whatsappLink("Hello Shree Pure Chem, I have an enquiry.")} variant="whatsapp" size="lg">
                  <WhatsAppIcon className="size-5" /> WhatsApp
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
