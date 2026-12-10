import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProperty, getUserId } from "@/api";
import PropertyGallery from "@/components/PropertyGallery";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps<"/properties/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { data: property } = await getProperty(slug);

  return property
    ? {
        title: `${property.title} | Kasa`,
        description: property.description,
      }
    : {};
}

const buttonClassName =
  "rounded-card bg-main-red hover:bg-dark-orange px-8 py-2 text-center text-sm font-medium text-white";

export default async function PropertyPage({
  params,
}: PageProps<"/properties/[slug]">) {
  const { slug } = await params;
  const { data: property, error, status } = await getProperty(slug);

  if (status === 404) {
    notFound();
  }

  if (!property) {
    return (
      <p role="alert" className="p-10 text-center">
        {error}
      </p>
    );
  }

  const isHost = (await getUserId()) === property.host.id;

  return (
    <div
      itemScope
      itemType="https://schema.org/Accommodation https://schema.org/Product"
      className="mx-auto flex w-full max-w-[1019px] flex-col gap-2.5 px-4 pt-2.5 pb-10 lg:gap-6 lg:px-6 lg:pt-10"
    >
      {property.cover && <link itemProp="image" href={property.cover} />}

      <div className="border-light-grey lg:border-b-[0.5px] lg:px-[7px] lg:py-4">
        <Link href="/" className="back-link gap-0">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="text-black"
            aria-hidden="true"
          >
            <path d="M11.6364 7.64077H5.24139L7.16613 5.71602C7.20087 5.68248 7.22857 5.64235 7.24763 5.59799C7.26669 5.55362 7.27672 5.5059 7.27714 5.45762C7.27756 5.40934 7.26835 5.36145 7.25007 5.31676C7.23179 5.27207 7.20479 5.23147 7.17064 5.19733C7.1365 5.16318 7.0959 5.13618 7.05121 5.1179C7.00652 5.09962 6.95863 5.09041 6.91035 5.09083C6.86207 5.09125 6.81435 5.10129 6.76998 5.12034C6.72562 5.1394 6.68549 5.1671 6.65195 5.20184L4.10647 7.74731C4.0383 7.81551 4 7.90798 4 8.00441C4 8.10083 4.0383 8.19331 4.10647 8.2615L6.65195 10.807C6.72053 10.8732 6.81239 10.9099 6.90773 10.909C7.00308 10.9082 7.09428 10.87 7.16171 10.8026C7.22913 10.7351 7.26737 10.6439 7.2682 10.5486C7.26903 10.4532 7.23237 10.3614 7.16613 10.2928L5.24139 8.36805H11.6364C11.7328 8.36805 11.8253 8.32974 11.8935 8.26154C11.9617 8.19334 12 8.10085 12 8.00441C12 7.90796 11.9617 7.81547 11.8935 7.74728C11.8253 7.67908 11.7328 7.64077 11.6364 7.64077Z" />
          </svg>
          Retour aux annonces
        </Link>
      </div>

      <div className="grid gap-2.5 lg:grid-cols-[616px_345px] lg:gap-x-2.5 lg:gap-y-6">
        <PropertyGallery
          propertyId={property.id}
          title={property.title}
          pictures={property.pictures}
        />

        <section className="rounded-card border-light-grey flex flex-col gap-10 border bg-white p-6 lg:col-start-1">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h1 itemProp="name" className="text-2xl font-medium">
                {property.title}
              </h1>
              {property.location && (
                <p className="text-dark-grey flex items-center gap-2 text-sm">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M8 1.64954C10.7562 1.64958 12.9999 3.89332 13 6.64954C13 10.2208 8.40493 14.108 8.20508 14.2775C8.14527 14.3245 8.07262 14.3507 8 14.3507C7.92737 14.3507 7.85474 14.3248 7.79492 14.2736C7.59834 14.1112 3 10.2179 3 6.64954C3.00015 3.89329 5.24373 1.64954 8 1.64954ZM8 2.29114C5.59842 2.29114 3.64077 4.24372 3.64062 6.64954C3.64062 9.51701 7.11113 12.8078 8 13.6027C8.88896 12.8034 12.3584 9.51268 12.3584 6.64954C12.3583 4.24802 10.4058 2.29118 8 2.29114ZM8 4.44836C9.21363 4.44836 10.2011 5.43591 10.2012 6.64954C10.2012 7.86319 9.21365 8.85071 8 8.85071C6.78636 8.85069 5.79883 7.86318 5.79883 6.64954C5.79887 5.43593 6.78639 4.44839 8 4.44836ZM8 5.08997C7.14108 5.08999 6.44047 5.79062 6.44043 6.64954C6.44043 7.50848 7.14106 8.20908 8 8.20911C8.85896 8.20911 9.55957 7.5085 9.55957 6.64954C9.55953 5.79061 8.85894 5.08997 8 5.08997Z" />
                  </svg>
                  <span itemProp="address">{property.location}</span>
                </p>
              )}
              <p
                itemProp="offers"
                itemScope
                itemType="https://schema.org/Offer"
                className="flex gap-1.5 text-sm"
              >
                <span className="font-medium">
                  <span itemProp="price">{property.price_per_night}</span>€
                </span>
                <meta itemProp="priceCurrency" content="EUR" />
                <span className="text-dark-grey">par nuit</span>
              </p>
            </div>
            {property.description && (
              <p itemProp="description" className="text-sm">
                {property.description}
              </p>
            )}
          </div>

          {property.equipments.length > 0 && (
            <section className="flex flex-col gap-4">
              <h2 className="text-sm font-medium">Équipements</h2>
              <ul className="grid w-full max-w-[316px] grid-cols-3 gap-2">
                {property.equipments.map((equipment) => (
                  <li
                    key={equipment}
                    itemProp="amenityFeature"
                    itemScope
                    itemType="https://schema.org/LocationFeatureSpecification"
                    className="rounded-small bg-light-grey text-dark-grey flex items-center justify-center px-2 py-2 text-center text-xs"
                  >
                    <span itemProp="name">{equipment}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {property.tags.length > 0 && (
            <section className="flex flex-col gap-[15px]">
              <h2 className="text-sm font-medium">Catégorie</h2>
              <ul className="flex flex-wrap gap-x-[18px] gap-y-2">
                {property.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-small bg-light-grey text-dark-grey px-4 py-2 text-xs"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </section>

        <section className="rounded-card border-light-grey flex flex-col gap-2 border bg-white p-6 lg:col-start-2 lg:row-start-1 lg:self-start">
          <h2 className="text-base font-medium">Votre hôte</h2>
          <div className="flex items-center gap-[18px] py-4">
            <div className="rounded-card bg-light-grey relative size-[82px] shrink-0 overflow-hidden">
              {property.host.picture && (
                <Image
                  src={property.host.picture}
                  alt=""
                  fill
                  sizes="82px"
                  className="object-cover"
                />
              )}
            </div>
            <p className="text-base">{property.host.name}</p>
            <p className="rounded-card bg-light-grey flex items-center gap-1 p-2 text-base">
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-main-red"
                aria-hidden="true"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span className="sr-only">Note :</span>
              {property.rating_avg}
            </p>
          </div>
          {!isHost && (
            <>
              <Link
                href={`/messages?property=${property.id}&peer=${property.host.id}`}
                className={buttonClassName}
              >
                Contacter l’hôte
              </Link>
              <Link
                href={`/messages?property=${property.id}&peer=${property.host.id}`}
                className={buttonClassName}
              >
                Envoyer un message
              </Link>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
