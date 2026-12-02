import DesktopMenu from "@/components/DesktopMenu";
import MobileMenu from "@/components/MobileMenu";

export default function Header() {
  return (
    <header>
      <DesktopMenu />
      <MobileMenu />
    </header>
  );
}
