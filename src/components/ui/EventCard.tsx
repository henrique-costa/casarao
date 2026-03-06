import Image from "next/image";
import type { EventItem } from "@/lib/types";

interface EventCardProps {
  item: EventItem;
  hideImageFade?: boolean;
}

export function EventCard({ item, hideImageFade = false }: EventCardProps) {
  return (
    <article className="group flex min-w-[300px] flex-col overflow-hidden border border-section-card-border bg-section-card-bg md:min-w-0">
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 80vw, (max-width: 1024px) 50vw, 33vw"
        />
        {!hideImageFade && (
          <div
            className="absolute inset-0 bg-gradient-to-t to-transparent"
            style={{ ["--tw-gradient-from" as string]: "var(--section-card-bg)" }}
          />
        )}
        <span className="absolute left-4 top-4 bg-gold px-3 py-1 text-xs font-medium uppercase tracking-wider text-navy">
          {item.tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-2 font-serif text-xl font-semibold text-section-heading">
          {item.title}
        </h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-section-text-muted">
          {item.description}
        </p>
        <div className="space-y-1 border-t border-section-card-border pt-4 text-xs text-section-text-muted">
          <p>{item.date}</p>
          <p>{item.time}</p>
          <p>{item.location}</p>
        </div>
      </div>
    </article>
  );
}
