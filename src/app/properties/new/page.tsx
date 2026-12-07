import type { Metadata } from "next";
import AddPropertyForm from "@/components/AddPropertyForm";

export const metadata: Metadata = {
  title: "Ajouter une propriété | Kasa",
};

export default function NewPropertyPage() {
  return <AddPropertyForm />;
}
