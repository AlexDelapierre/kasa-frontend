import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import PropertyGallery from "@/components/PropertyGallery";

const pictures = ["/photo-1.jpg", "/photo-2.jpg", "/photo-3.jpg"];

function isShown(position: number) {
  const photo = screen.getByAltText(`Studio, photo ${position} sur 3`);
  return photo.getAttribute("aria-hidden") === "false";
}

describe("PropertyGallery", () => {
  it("affiche la première photo et le compteur", () => {
    render(
      <PropertyGallery propertyId="1" title="Studio" pictures={pictures} />,
    );

    expect(isShown(1)).toBe(true);
    expect(isShown(2)).toBe(false);
    expect(screen.getByText("1 / 3")).toBeTruthy();
  });

  it("passe à la photo suivante", () => {
    render(
      <PropertyGallery propertyId="1" title="Studio" pictures={pictures} />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Photo suivante" }));

    expect(isShown(2)).toBe(true);
    expect(isShown(1)).toBe(false);
    expect(screen.getByText("2 / 3")).toBeTruthy();
  });

  it("revient à la première photo après la dernière", () => {
    render(
      <PropertyGallery propertyId="1" title="Studio" pictures={pictures} />,
    );
    const next = screen.getByRole("button", { name: "Photo suivante" });

    fireEvent.click(next);
    fireEvent.click(next);
    expect(screen.getByText("3 / 3")).toBeTruthy();

    fireEvent.click(next);
    expect(isShown(1)).toBe(true);
    expect(screen.getByText("1 / 3")).toBeTruthy();
  });

  it("va à la dernière photo depuis la première", () => {
    render(
      <PropertyGallery propertyId="1" title="Studio" pictures={pictures} />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Photo précédente" }));

    expect(isShown(3)).toBe(true);
    expect(screen.getByText("3 / 3")).toBeTruthy();
  });

  it("affiche la photo choisie avec une vignette", () => {
    render(
      <PropertyGallery propertyId="1" title="Studio" pictures={pictures} />,
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Afficher la photo 3 sur 3" }),
    );

    expect(isShown(3)).toBe(true);
    expect(screen.getByText("3 / 3")).toBeTruthy();
  });

  it("affiche les vignettes des autres photos, à la suite de la photo affichée", () => {
    render(
      <PropertyGallery propertyId="1" title="Studio" pictures={pictures} />,
    );
    const thumbnailNames = () =>
      screen
        .getAllByRole("button", { name: /Afficher la photo/ })
        .map((button) => button.getAttribute("aria-label"));

    expect(thumbnailNames()).toEqual([
      "Afficher la photo 2 sur 3",
      "Afficher la photo 3 sur 3",
    ]);

    fireEvent.click(screen.getByRole("button", { name: "Photo suivante" }));

    expect(thumbnailNames()).toEqual([
      "Afficher la photo 3 sur 3",
      "Afficher la photo 1 sur 3",
    ]);
  });

  it("n'affiche ni flèches, ni compteur, ni vignettes avec une seule photo", () => {
    render(
      <PropertyGallery
        propertyId="1"
        title="Studio"
        pictures={["/photo-1.jpg"]}
      />,
    );

    expect(screen.queryByRole("button", { name: "Photo suivante" })).toBeNull();
    expect(
      screen.queryByRole("button", { name: "Photo précédente" }),
    ).toBeNull();
    expect(
      screen.queryByRole("button", { name: /Afficher la photo/ }),
    ).toBeNull();
    expect(screen.queryByText("1 / 1")).toBeNull();
    expect(screen.getByAltText("Studio, photo 1 sur 1")).toBeTruthy();
  });
});
