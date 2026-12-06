import { cookies } from "next/headers";
import DesktopMenu from "@/components/DesktopMenu";
import MobileMenu from "@/components/MobileMenu";

export default async function Header() {
  const isLoggedIn = (await cookies()).has("token");

  return (
    <header>
      <DesktopMenu isLoggedIn={isLoggedIn} />
      <MobileMenu isLoggedIn={isLoggedIn} />
    </header>
  );
}
