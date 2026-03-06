import Image from "next/image";
import type { ClassItem } from "@/lib/types";
import { Button } from "./Button";

interface ClassCardProps {
  item: ClassItem;
}

export function ClassCard({ item }: ClassCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-section-card-border bg-section-card-bg">
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t to-transparent"
          style={{ ["--tw-gradient-from" as string]: "var(--section-card-bg)" }}
        />
        <span className="absolute right-4 top-4 bg-wine px-3 py-1 text-xs font-medium uppercase tracking-wider text-light">
          {item.level}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-2 font-serif text-xl font-semibold text-section-heading">
          {item.title}
        </h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-section-text-muted">
          {item.description}
        </p>
        <div className="mb-4 flex items-center gap-4 text-xs text-section-text-muted">
          <span>{item.duration}</span>
          <span className="h-1 w-1 rounded-full bg-section-text-muted" />
          <span>{item.price}</span>
        </div>
        <Button variant="outline" href={`#${item.title}`}>
          Inscreva-se
        </Button>
      </div>
    </article>
  );
}
