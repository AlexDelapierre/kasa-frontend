import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import FavoritesList from "@/components/FavoritesList";
import FavoritesProvider from "@/components/FavoritesProvider";
import type { Property } from "@/types";

const storageKey = "kasa_guest_favorites";

function createProperty(id: string, title: string): Property {
  return {
    id,
    slug: id,
    title,
    description: null,
    cover: null,
    location: "Paris",
    price_per_night: 100,
    rating_avg: 4,
    ratings_count: 1,
    host: { id: 1, name: "Hôte", picture: null },
  };
}

const properties = [
  createProperty("a", "Studio"),
  createProperty("b", "Chalet"),
  createProperty("c", "Loft"),
];

function renderList() {
  render(
    <FavoritesProvider>
      <FavoritesList properties={properties} />
    </FavoritesProvider>,
  );
}

describe("FavoritesList", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("affiche seulement les logements favoris", () => {
    localStorage.setItem(storageKey, JSON.stringify(["a", "c"]));

    renderList();

    expect(screen.getByText("Studio")).toBeTruthy();
    expect(screen.getByText("Loft")).toBeTruthy();
    expect(screen.queryByText("Chalet")).toBeNull();
  });

  it("indique qu'il n'y a aucun favori", () => {
    renderList();

    expect(screen.getByText("Aucun favori pour le moment.")).toBeTruthy();
  });

  it("propose de retirer chaque favori affiché", () => {
    localStorage.setItem(storageKey, JSON.stringify(["a"]));

    renderList();

    expect(
      screen.getByRole("button", { name: "Retirer des favoris" }),
    ).toBeTruthy();
  });
});
