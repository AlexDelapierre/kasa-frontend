import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-light-grey flex items-center justify-between gap-4 border-t bg-white px-10 py-2">
      <Image src="/logo-icon.svg" alt="Kasa" width={46} height={53} />
      <p className="text-dark-grey text-xs font-medium">
        © 2026 Kasa. All rights reserved
      </p>
    </footer>
  );
}
