import { PrimaryNav } from "@/components/layout/primary-nav";

type NavbarProps = {
  revealProgress?: number;
};

export function Navbar({ revealProgress }: NavbarProps) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <PrimaryNav
        className="pointer-events-auto w-full px-0"
        revealProgress={revealProgress}
      />
    </header>
  );
}
