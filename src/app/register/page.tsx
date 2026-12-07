import type { Metadata } from "next";
import RegisterForm from "@/components/RegisterForm";

export const metadata: Metadata = {
  title: "Inscription | Kasa",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
