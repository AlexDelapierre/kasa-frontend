import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/types";

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="relative flex h-full flex-col">
      <div className="rounded-t-card relative h-[376px] overflow-hidden bg-white">
        {property.cover && (
          <Image
            src={property.cover}
            alt={property.title}
            fill
            sizes="(min-width: 1024px) 355px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        )}
        <button
          type="button"
          aria-label="Ajouter aux favoris"
          className="rounded-small bg-light-grey text-dark-grey absolute top-4 right-4 z-10 flex size-8 items-center justify-center"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            opacity="0.7"
            aria-hidden="true"
          >
            <path d="M8 12.658C7.968 12.658 7.938 12.65 7.908 12.636C7.708 12.532 3 10.056 3 6.28604C3 4.66404 4.32 3.34204 5.942 3.34204C6.71 3.34204 7.448 3.65004 8 4.19604C8.552 3.65004 9.29 3.34204 10.058 3.34204C11.68 3.34204 13 4.66404 13 6.28604C13 10.058 8.292 12.532 8.092 12.636C8.062 12.65 8.032 12.658 8 12.658Z" />
          </svg>
        </button>
      </div>

      <div className="rounded-b-card flex min-h-44 flex-1 flex-col justify-between gap-9 bg-white px-6 pt-4 pb-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-lg font-medium">
            <Link
              href={`/properties/${property.slug}`}
              className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-main-red"
            >
              {property.title}
            </Link>
          </h2>
          <p className="text-dark-grey text-sm">{property.location}</p>
        </div>
        <p className="flex gap-1.5 text-sm">
          <span className="font-medium">{property.price_per_night}€</span>
          <span className="text-dark-grey">par nuit</span>
        </p>
      </div>
    </article>
  );
}
