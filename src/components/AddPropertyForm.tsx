"use client";

import Link from "next/link";
import Image from "next/image";
import { startTransition, useActionState, useState } from "react";
import { addPropertyAction } from "@/actions";

const equipments = [
  "Micro-Ondes",
  "Clic-clac",
  "Douche italienne",
  "Four",
  "Frigo",
  "Rangements",
  "WIFI",
  "Lit",
  "Parking",
  "Bouilloire",
  "Sèche Cheveux",
  "SDB",
  "Machine à laver",
  "Toilettes sèches",
  "Cuisine équipée",
  "Cintres",
  "Télévision",
  "Baie vitrée",
  "Chambre Séparée",
  "Hotte",
  "Climatisation",
  "Baignoire",
  "Frigo Américain",
  "Vue Parc",
];

const tags = [
  "Parc",
  "Night Life",
  "Culture",
  "Nature",
  "Touristique",
  "Vue sur mer",
  "Pour les couples",
  "Famille",
  "Forêt",
];

const inputClassName =
  "border-light-grey h-12 w-full rounded-sm border bg-white px-3 text-sm";

const cardClassName =
  "rounded-card border-light-grey flex flex-col gap-5 border bg-white p-6 md:p-[100px_100px]";

const plusButtonClassName =
  "bg-main-red hover:bg-dark-orange has-[:focus-visible]:outline-main-red flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-sm text-2xl text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2";

export default function AddPropertyForm() {
  const [state, formAction, isPending] = useActionState(addPropertyAction, {
    error: "",
  });
  const [previews, setPreviews] = useState<
    Record<string, { name: string; url: string }>
  >({});
  const [pictureKeys, setPictureKeys] = useState(["picture-0"]);
  const [customTags, setCustomTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");

  function showPreview(key: string, file?: File) {
    if (!file) {
      return;
    }

    setPreviews({
      ...previews,
      [key]: { name: file.name, url: URL.createObjectURL(file) },
    });
  }

  function addTag() {
    const tag = newTag.trim();

    if (tag && ![...tags, ...customTags].includes(tag)) {
      setCustomTags([...customTags, tag]);
    }

    setNewTag("");
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        startTransition(() => formAction(new FormData(event.currentTarget)));
      }}
      className="mx-auto flex w-full max-w-[1160px] flex-col gap-8 px-6 py-10"
    >
      <div>
        <Link
          href="/"
          className="rounded-card bg-light-grey text-dark-grey inline-flex items-center gap-1 px-4 py-2 text-sm font-medium"
        >
          <span aria-hidden="true">←</span> Retour
        </Link>
      </div>

      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-medium md:text-[32px]">
          Ajouter une propriété
        </h1>
        <button
          type="submit"
          disabled={isPending}
          className="rounded-card bg-main-red hover:bg-dark-orange px-8 py-2 text-sm font-medium text-white disabled:opacity-70"
        >
          {isPending ? "Ajout..." : "Ajouter"}
        </button>
      </div>

      {state.error && (
        <p role="alert" className="text-main-red text-sm">
          {state.error}
        </p>
      )}

      <div className="grid items-start gap-6 md:grid-cols-2">
        <section className={cardClassName}>
          <label className="flex flex-col gap-2 text-base font-medium">
            Mot de passe (confirmation pour devenir propriétaire)
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className={inputClassName}
            />
          </label>

          <label className="flex flex-col gap-2 text-base font-medium">
            Titre de la propriété
            <input
              name="title"
              placeholder="Ex : Appartement cosy au coeur de paris"
              required
              className={inputClassName}
            />
          </label>

          <label className="flex flex-col gap-2 text-base font-medium">
            Description
            <textarea
              name="description"
              placeholder="Décrivez votre propriété en détail..."
              required
              rows={6}
              className="border-light-grey w-full rounded-sm border bg-white p-3 text-sm"
            />
          </label>

          <label className="flex flex-col gap-2 text-base font-medium">
            Code postal
            <input
              name="postalCode"
              inputMode="numeric"
              pattern="[0-9]{5}"
              title="5 chiffres"
              required
              className={inputClassName}
            />
          </label>

          <label className="flex flex-col gap-2 text-base font-medium">
            Localisation
            <input name="location" required className={inputClassName} />
          </label>

          <label className="flex flex-col gap-2 text-base font-medium">
            Prix par nuit (€)
            <input
              name="price"
              type="number"
              min="1"
              required
              className={inputClassName}
            />
          </label>
        </section>

        <div className="flex flex-col gap-6">
          <section className={cardClassName}>
            <div className="flex flex-col gap-2">
              <span className="text-base font-medium">Image de couverture</span>
              <div className="flex gap-3">
                <span className="border-light-grey flex h-12 flex-1 items-center truncate rounded-sm border bg-white px-3 text-sm">
                  {previews.cover?.name}
                </span>
                <label className={plusButtonClassName}>
                  <span aria-hidden="true">+</span>
                  <span className="sr-only">
                    Choisir l&apos;image de couverture
                  </span>
                  <input
                    name="cover"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    required
                    className="sr-only"
                    onChange={(event) =>
                      showPreview("cover", event.target.files?.[0])
                    }
                  />
                </label>
              </div>
              {previews.cover && (
                <Image
                  src={previews.cover.url}
                  alt="Aperçu de l'image de couverture"
                  width={120}
                  height={80}
                  unoptimized
                  className="h-20 w-[120px] rounded-sm object-cover"
                />
              )}
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-base font-medium">Image du logement</span>
              {pictureKeys.map((key, index) => (
                <div key={key} className="flex flex-col gap-2">
                  <div className="flex gap-3">
                    <span className="border-light-grey flex h-12 flex-1 items-center truncate rounded-sm border bg-white px-3 text-sm">
                      {previews[key]?.name}
                    </span>
                    <label className={plusButtonClassName}>
                      <span aria-hidden="true">+</span>
                      <span className="sr-only">
                        Choisir l&apos;image du logement {index + 1}
                      </span>
                      <input
                        name="pictures"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="sr-only"
                        onChange={(event) =>
                          showPreview(key, event.target.files?.[0])
                        }
                      />
                    </label>
                  </div>
                  {previews[key] && (
                    <Image
                      src={previews[key].url}
                      alt={`Aperçu de l'image du logement ${index + 1}`}
                      width={120}
                      height={80}
                      unoptimized
                      className="h-20 w-[120px] rounded-sm object-cover"
                    />
                  )}
                </div>
              ))}
              <button
                type="button"
                className="text-main-red self-start text-base"
                onClick={() =>
                  setPictureKeys([
                    ...pictureKeys,
                    `picture-${pictureKeys.length}`,
                  ])
                }
              >
                +Ajouter une image
              </button>
            </div>
          </section>

          <section className={cardClassName}>
            <label className="flex flex-col gap-2 text-base font-medium">
              Nom de l&apos;hôte
              <input name="hostName" className={inputClassName} />
            </label>

            <div className="flex flex-col gap-2">
              <span className="text-base font-medium">Photo de profil</span>
              <div className="flex gap-3">
                <span className="border-light-grey flex h-12 flex-1 items-center truncate rounded-sm border bg-white px-3 text-sm">
                  {previews.host?.name}
                </span>
                <label className={plusButtonClassName}>
                  <span aria-hidden="true">+</span>
                  <span className="sr-only">Choisir la photo de profil</span>
                  <input
                    name="hostPicture"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="sr-only"
                    onChange={(event) =>
                      showPreview("host", event.target.files?.[0])
                    }
                  />
                </label>
              </div>
            </div>
          </section>
        </div>

        <fieldset className={cardClassName}>
          <legend className="sr-only">Équipements</legend>
          <h2 className="text-base font-medium" aria-hidden="true">
            Équipements
          </h2>
          <div className="grid grid-cols-2 gap-x-6 gap-y-4">
            {equipments.map((equipment) => (
              <label
                key={equipment}
                className="flex items-center gap-3 text-sm"
              >
                <input
                  type="checkbox"
                  name="equipments"
                  value={equipment}
                  className="accent-main-red size-4"
                />
                {equipment}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={cardClassName}>
          <legend className="sr-only">Catégories</legend>
          <h2 className="text-base font-medium" aria-hidden="true">
            Catégories
          </h2>
          <div className="flex flex-wrap gap-2">
            {[...tags, ...customTags].map((tag) => (
              <label
                key={tag}
                className="bg-light-grey text-dark-grey has-[:checked]:bg-main-red has-[:focus-visible]:outline-main-red cursor-pointer rounded-sm px-4 py-2.5 text-sm has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2"
              >
                <input
                  type="checkbox"
                  name="tags"
                  value={tag}
                  defaultChecked={customTags.includes(tag)}
                  className="sr-only"
                />
                {tag}
              </label>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="newTag" className="text-base font-medium">
              Ajouter une catégorie personnalisée
            </label>
            <div className="flex gap-3">
              <input
                id="newTag"
                value={newTag}
                placeholder="Nouveau tag"
                className={inputClassName}
                onChange={(event) => setNewTag(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    addTag();
                  }
                }}
              />
              <button
                type="button"
                aria-label="Ajouter le tag"
                className="bg-main-red hover:bg-dark-orange size-12 shrink-0 rounded-sm text-2xl text-white"
                onClick={addTag}
              >
                +
              </button>
            </div>
            <button
              type="button"
              className="text-main-red self-start text-base"
              onClick={addTag}
            >
              +Ajouter un tag
            </button>
          </div>
        </fieldset>
      </div>
    </form>
  );
}
