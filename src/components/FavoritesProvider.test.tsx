import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { toggleFavoriteAction, transferFavoritesAction } from "@/actions";
import FavoriteButton from "@/components/FavoriteButton";
import FavoritesProvider from "@/components/FavoritesProvider";

vi.mock("@/actions", () => ({
  toggleFavoriteAction: vi.fn().mockResolvedValue(undefined),
  transferFavoritesAction: vi.fn().mockResolvedValue(undefined),
}));

const storageKey = "kasa_guest_favorites";

function renderButton(accountIds: string[]) {
  render(
    <FavoritesProvider accountIds={accountIds}>
      <FavoriteButton propertyId="abc" />
    </FavoritesProvider>,
  );
}

describe("FavoritesProvider avec un compte connecté", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it("affiche les favoris du compte", () => {
    renderButton(["abc"]);

    expect(
      screen.getByRole("button", { name: "Retirer des favoris" }),
    ).toBeTruthy();
  });

  it("ajoute le logement avec le serveur sans toucher au navigateur", () => {
    renderButton([]);

    fireEvent.click(
      screen.getByRole("button", { name: "Ajouter aux favoris" }),
    );

    expect(toggleFavoriteAction).toHaveBeenCalledWith("abc", false);
    expect(localStorage.getItem(storageKey)).toBeNull();
  });

  it("retire le logement avec le serveur", () => {
    renderButton(["abc"]);

    fireEvent.click(
      screen.getByRole("button", { name: "Retirer des favoris" }),
    );

    expect(toggleFavoriteAction).toHaveBeenCalledWith("abc", true);
  });

  it("transfère les favoris du visiteur vers le compte puis les efface du navigateur", async () => {
    localStorage.setItem(storageKey, JSON.stringify(["un", "deux"]));

    renderButton([]);

    await waitFor(() =>
      expect(transferFavoritesAction).toHaveBeenCalledWith(["un", "deux"]),
    );
    await waitFor(() => expect(localStorage.getItem(storageKey)).toBeNull());
  });
});
