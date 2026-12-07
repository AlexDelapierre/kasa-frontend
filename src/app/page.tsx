import type { Metadata } from "next";
import Image from "next/image";
import { getProperties } from "@/api";
import PropertyCard from "@/components/PropertyCard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Accueil | Kasa",
  description:
    "Avec Kasa, vivez des séjours uniques dans des hébergements chaleureux, sélectionnés avec soin par nos hôtes.",
};

const steps = [
  {
    title: "Recherchez",
    text: "Entrez votre destination, vos dates et laissez Kasa faire le reste",
  },
  {
    title: "Réservez",
    text: "Profitez d’une plateforme sécurisée et de profils d’hôtes vérifiés.",
  },
  {
    title: "Vivez l’expérience",
    text: "Installez-vous, profitez de votre séjour, et sentez-vous chez vous, partout.",
  },
];

export default async function HomePage() {
  const { data, error } = await getProperties();

  return (
    <div className="mx-auto flex w-full max-w-[1163px] flex-col gap-10 px-6 py-10">
      <div className="flex flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-main-red text-[32px] leading-[1.426] font-bold">
            Chez vous, partout et ailleurs
          </h1>
          <p className="text-sm text-black">
            Avec Kasa, vivez des séjours uniques dans des hébergements
            chaleureux, sélectionnés avec soin par nos hôtes.
          </p>
        </div>
        <div className="rounded-large relative h-[458px] w-full overflow-hidden bg-white">
          <Image
            src="/banner.jpg"
            alt=""
            fill
            sizes="1115px"
            loading="eager"
            className="object-cover"
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="text-center">
          {error}
        </p>
      )}
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data?.map((property) => (
          <li key={property.id}>
            <PropertyCard property={property} />
          </li>
        ))}
      </ul>

      <section className="rounded-card flex flex-col items-center gap-10 bg-white px-2 py-10 md:p-10">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="text-2xl font-semibold">Comment ça marche ?</h2>
          <p className="max-w-[680px] text-sm text-black">
            Que vous partiez pour un week-end improvisé, des vacances en famille
            ou un voyage professionnel, Kasa vous aide à trouver un lieu qui
            vous ressemble.
          </p>
        </div>
        <ul className="flex w-full flex-col gap-2 md:flex-row md:justify-center md:gap-4">
          {steps.map((step) => (
            <li
              key={step.title}
              className="rounded-card bg-dark-orange border-light-grey flex min-h-[199px] flex-col gap-[17px] border px-[22px] py-11 text-white md:w-[270px]"
            >
              <h3 className="text-lg font-medium">{step.title}</h3>
              <p className="text-xs">{step.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
