import Image from "next/image";
import Link from "next/link";
import FavoriteButton from "@/components/FavoriteButton";
import type { Property } from "@/types";

export default function PropertyCard({
  property,
  eager = false,
}: {
  property: Property;
  eager?: boolean;
}) {
  return (
    <article className="relative flex h-full flex-col">
      <div className="rounded-t-card relative h-[376px] overflow-hidden bg-white">
        {property.cover && (
          <Image
            src={property.cover}
            alt={property.title}
            fill
            sizes="(min-width: 1024px) 355px, (min-width: 640px) 50vw, 100vw"
            loading={eager ? "eager" : "lazy"}
            className="object-cover"
          />
        )}
        <FavoriteButton propertyId={property.id} />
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
