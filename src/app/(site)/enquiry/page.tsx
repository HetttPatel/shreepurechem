import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";

import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { company } from "@/config/company";
import { whatsappLink } from "@/config/site";

export const metadata: Metadata = {
  title: "Request a quote",
  description: "Send Shree Pure Chem an enquiry for analytical lab and chromatography consumables. Our team will get back to you.",
};

export default function EnquiryPage() {
  return (
    <>
      <PageHeader
        title="Request a quote"
        description="Tell us what you need and our team will get back to you."
        crumbs={[{ name: "Home", href: "/" }, { name: "Request a quote" }]}
      />
      <Container className="grid gap-10 py-10 sm:py-14 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <EnquiryForm />
        </div>
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-card" aria-labelledby="direct-contact">
          <h2 id="direct-contact" className="text-lg font-semibold">
            Prefer to talk?
          </h2>
          <p className="mt-2 text-sm text-slate-600">Send your orders, queries or quotation requests directly:</p>
          <ul className="mt-4 space-y-3 text-sm">
            {company.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="inline-flex items-center gap-2 font-medium text-brand-700 hover:underline">
                  <Phone aria-hidden className="size-4" /> {p.display}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${company.email}`} className="inline-flex items-center gap-2 font-medium text-brand-700 hover:underline">
                <Mail aria-hidden className="size-4" /> {company.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink("Hello Shree Pure Chem, I have an enquiry.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-[#128040] hover:underline"
              >
                <WhatsAppIcon className="size-4" /> WhatsApp {company.whatsapp.display}
              </a>
            </li>
          </ul>
        </aside>
      </Container>
    </>
  );
}
