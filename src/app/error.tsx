"use client";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-10 px-4 py-10 text-center">
      <div>
        <h1 className="text-main-red text-2xl font-bold">
          Une erreur est survenue
        </h1>
        <p className="text-sm text-black">
          Veuillez réessayer dans quelques instants.
        </p>
      </div>

      <button
        type="button"
        onClick={retry}
        className="rounded-card bg-main-red hover:bg-dark-orange w-[200px] px-8 py-2 text-sm font-medium text-white"
      >
        Réessayer
      </button>
    </div>
  );
}
