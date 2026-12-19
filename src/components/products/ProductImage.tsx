import Image from "next/image";
import { Beaker, CircleDot, Columns3, FlaskConical, Funnel, Pipette, ShieldCheck, TestTube, type LucideIcon } from "lucide-react";
import type { MediaVM } from "@/lib/catalog";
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
  image,
  className,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 40vw",
  fallbackIcon: Icon = FlaskConical,
  contain = false,
}: {
  image: MediaVM | null;
  className?: string;
  sizes?: string;
  fallbackIcon?: LucideIcon;
  /** Show the photo as a framed square on a plain header, so small source photos are never stretched across a wide card. */
  contain?: boolean;
}) {
  return (
    <div className={cn("relative overflow-hidden", contain && image ? "bg-slate-50" : "bg-gradient-to-b from-[#9a9a9a] to-[#f4f4f4]", className)}>
      {image ? (
        <div className={contain ? "absolute inset-y-4 left-1/2 aspect-square -translate-x-1/2 overflow-hidden rounded-xl shadow-card" : "absolute inset-0"}>
          <Image src={image.url} alt={image.alt} fill sizes={sizes} className="object-cover transition-transform duration-300 group-hover:scale-105" />
        </div>
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <Icon aria-hidden strokeWidth={1.25} className="size-1/3 text-white/90 drop-shadow-[0_2px_6px_rgb(15_27_45/0.35)]" />
        </div>
      )}
    </div>
  );
}
