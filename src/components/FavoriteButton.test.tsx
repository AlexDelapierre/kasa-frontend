import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import FavoriteButton from "@/components/FavoriteButton";
import FavoritesProvider from "@/components/FavoritesProvider";

const storageKey = "kasa_guest_favorites";

function renderButton(propertyId = "abc") {
  render(
    <FavoritesProvider>
      <FavoriteButton propertyId={propertyId} />
    </FavoritesProvider>,
  );
}

describe("FavoriteButton", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("propose d'ajouter le logement quand il n'est pas favori", () => {
    renderButton();

    expect(
      screen.getByRole("button", { name: "Ajouter aux favoris" }),
    ).toBeTruthy();
  });

  it("ajoute le logement aux favoris et l'enregistre dans le navigateur", () => {
    renderButton();

    fireEvent.click(
      screen.getByRole("button", { name: "Ajouter aux favoris" }),
    );

    expect(
      screen.getByRole("button", { name: "Retirer des favoris" }),
    ).toBeTruthy();
    expect(JSON.parse(localStorage.getItem(storageKey) ?? "[]")).toEqual([
      "abc",
    ]);
  });

  it("retire le logement des favoris au second clic", () => {
    renderButton();
    fireEvent.click(
      screen.getByRole("button", { name: "Ajouter aux favoris" }),
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Retirer des favoris" }),
    );

    expect(
      screen.getByRole("button", { name: "Ajouter aux favoris" }),
    ).toBeTruthy();
    expect(JSON.parse(localStorage.getItem(storageKey) ?? "[]")).toEqual([]);
  });

  it("affiche à nouveau le favori quand on revient sur le site", () => {
    localStorage.setItem(storageKey, JSON.stringify(["abc"]));

    renderButton();

    expect(
      screen.getByRole("button", { name: "Retirer des favoris" }),
    ).toBeTruthy();
  });

  it("garde les autres favoris quand on en ajoute un", () => {
    localStorage.setItem(storageKey, JSON.stringify(["autre"]));
    renderButton();

    fireEvent.click(
      screen.getByRole("button", { name: "Ajouter aux favoris" }),
    );

    expect(JSON.parse(localStorage.getItem(storageKey) ?? "[]")).toEqual([
      "autre",
      "abc",
    ]);
  });

  it("garde deux favoris ajoutés l'un après l'autre sans rechargement", () => {
    render(
      <FavoritesProvider>
        <FavoriteButton propertyId="un" />
        <FavoriteButton propertyId="deux" />
      </FavoritesProvider>,
    );
    const [premier, second] = screen.getAllByRole("button", {
      name: "Ajouter aux favoris",
    });

    fireEvent.click(premier);
    fireEvent.click(second);

    expect(JSON.parse(localStorage.getItem(storageKey) ?? "[]")).toEqual([
      "un",
      "deux",
    ]);
  });

  it("ignore un contenu illisible dans le navigateur", () => {
    localStorage.setItem(storageKey, "pas du json");

    renderButton();

    expect(
      screen.getByRole("button", { name: "Ajouter aux favoris" }),
    ).toBeTruthy();
  });
});
