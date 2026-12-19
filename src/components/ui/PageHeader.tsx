import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Container } from "./Container";

export type Crumb = { name: string; href?: string };

export function PageHeader({ title, description, crumbs }: { title: string; description?: ReactNode; crumbs: Crumb[] }) {
  return (
    <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-br from-brand-50 via-white to-leaf-50">
      <div aria-hidden className="hex-pattern absolute inset-0" />
      <Container className="relative py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-600">
            {crumbs.map((c, i) => (
              <li key={c.name} className="flex items-center gap-1">
                {i > 0 && <ChevronRight aria-hidden className="size-3.5 text-slate-400" />}
                {c.href ? (
                  <Link href={c.href} className="hover:text-brand-700 hover:underline">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-medium text-ink">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="text-3xl font-semibold sm:text-4xl lg:text-[2.75rem]">{title}</h1>
        {description && <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">{description}</p>}
      </Container>
    </section>
  );
}
