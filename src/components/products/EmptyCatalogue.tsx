import Link from "next/link";
import { PackageSearch } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";

/** Friendly message while the catalogue (or a category) has no products yet. */
export function EmptyCatalogue({ title = "Our online catalogue is coming soon", text }: { title?: string; text?: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center" data-testid="empty-catalogue">
      <PackageSearch aria-hidden className="mx-auto size-12 text-slate-400" />
      <p className="mt-4 font-display text-lg font-semibold text-ink">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
        {text ?? "We supply a wide range of analytical lab and chromatography consumables. Send us your requirement and our team will get back to you."}
      </p>
      <Link href="/enquiry" className={buttonClasses("primary", "md", "mt-6")}>
        Send an enquiry
      </Link>
    </div>
  );
}
