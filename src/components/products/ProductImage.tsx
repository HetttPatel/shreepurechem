import Image from "next/image";
import { Beaker, CircleDot, Columns3, FlaskConical, Funnel, Pipette, ShieldCheck, TestTube, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

/** Icon for products that have no photo yet, chosen from the product name. */
export function iconFor(name: string): LucideIcon {
  const n = name.toLowerCase();
  if (/column/.test(n)) return Columns3;
  if (/safety/.test(n)) return ShieldCheck;
  if (/pipette/.test(n)) return Pipette;
  if (/funnel/.test(n)) return Funnel;
  if (/beaker|reagent|bottle|desiccator|chamber/.test(n)) return Beaker;
  if (/tube/.test(n)) return TestTube;
  if (/filter|membrane/.test(n)) return CircleDot;
  return FlaskConical;
}

/** Square product tile on the catalogue's grey gradient. Photos are already in that format (ADR-0002); products without one get a matching icon tile. */
export function ProductImage({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 40vw",
  fallbackIcon: Icon = FlaskConical,
}: {
  src: string | null;
  alt: string;
  className?: string;
  sizes?: string;
  fallbackIcon?: LucideIcon;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-gradient-to-b from-[#9a9a9a] to-[#f4f4f4]", className)}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover transition-transform duration-300 group-hover:scale-105" />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 pb-4">
          <Icon aria-hidden strokeWidth={1.25} className="size-2/5 text-white/90 drop-shadow-[0_2px_6px_rgb(15_27_45/0.35)]" />
          <span className="hidden rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-slate-600 sm:block">Photo coming soon</span>
        </div>
      )}
    </div>
  );
}
