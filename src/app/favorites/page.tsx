import type { Metadata } from "next";
import { getProperties } from "@/api";
import FavoritesList from "@/components/FavoritesList";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Vos favoris | Kasa",
};

export default async function FavoritesPage() {
  const { data, error } = await getProperties();

  return (
    <div className="mx-auto flex w-full max-w-[1163px] flex-col gap-10 px-6 py-10">
      <div className="flex flex-col items-center gap-4 text-center md:gap-2">
        <h1 className="text-main-red text-[32px] leading-[1.426] font-bold">
          Vos favoris
        </h1>
        <p className="text-sm text-black">
          Retrouvez ici tous les logements que vous avez aimés.
          <br />
          Prêts à réserver ? Un simple clic et votre prochain séjour est en
          route.
        </p>
      </div>

      {error && (
        <p role="alert" className="text-center">
          {error}
        </p>
      )}
      {data && <FavoritesList properties={data} />}
    </div>
  );
}
