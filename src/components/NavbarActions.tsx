"use client";

import { AuthButton } from "@/components/AuthButton";
import { ThemeToggle } from "@/components/ThemeToggle";

export function NavbarActions() {
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <AuthButton />
      <ThemeToggle />
    </div>
  );
}
