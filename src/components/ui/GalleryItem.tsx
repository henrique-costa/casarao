"use client";

import Image from "next/image";
import type { GalleryItem as GalleryItemType } from "@/lib/types";

interface GalleryItemProps {
  item: GalleryItemType;
}

export function GalleryItem({ item }: GalleryItemProps) {
  return (
    <div
      className={`group relative overflow-hidden ${
        item.featured ? "md:col-span-1 md:row-span-2" : ""
      }`}
    >
      <div className={`relative ${item.featured ? "aspect-[3/4]" : "aspect-square"} w-full`}>
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-teal-dark/0 transition-colors duration-500 group-hover:bg-teal-dark/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <h3 className="text-center font-serif text-xl font-semibold text-light">
            {item.title}
          </h3>
          <p className="mt-1 text-sm text-gold">{item.category}</p>
        </div>
      </div>
    </div>
  );
}
