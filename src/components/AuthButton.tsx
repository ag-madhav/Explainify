"use client";

import { useEffect, useRef, useState } from "react";

import { AuthModal } from "@/components/AuthModal";
import { useAuth } from "@/hooks/useAuth";
import { signOut } from "@/lib/supabase/auth";

export function AuthButton() {
  const { user, loading } = useAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  async function handleSignOut() {
    setIsSigningOut(true);
    await signOut();
    setMenuOpen(false);
    setIsSigningOut(false);
    window.location.reload();
  }

  if (loading) {
    return (
      <div
        className="h-9 w-20 animate-pulse rounded-xl bg-elevated"
        aria-hidden="true"
      />
    );
  }

  if (user) {
    const displayEmail = user.email ?? "Account";

    return (
      <div className="relative" ref={menuRef}>
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex max-w-[140px] items-center gap-2 rounded-xl border border-surface-border bg-elevated px-3 py-2 text-sm font-medium text-foreground transition-all duration-200 hover:border-indigo-500/40 hover:bg-accent-muted sm:max-w-[180px]"
          aria-expanded={menuOpen}
          aria-haspopup="true"
        >
          <UserIcon />
          <span className="truncate">{displayEmail}</span>
          <ChevronIcon open={menuOpen} />
        </button>

        {menuOpen && (
          <div className="glass-panel absolute right-0 z-50 mt-2 w-48 rounded-xl py-1 shadow-xl">
            <p className="truncate px-4 py-2 text-xs text-muted">{displayEmail}</p>
            <div className="my-1 h-px bg-surface-border" />
            <button
              type="button"
              onClick={handleSignOut}
              disabled={isSigningOut}
              className="w-full px-4 py-2 text-left text-sm text-foreground transition-colors hover:bg-accent-muted disabled:opacity-50"
            >
              {isSigningOut ? "Signing out…" : "Log out"}
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        className="rounded-xl border border-surface-border bg-elevated px-4 py-2 text-sm font-medium text-foreground transition-all duration-200 hover:border-indigo-500/40 hover:bg-accent-muted"
      >
        Log in
      </button>

      <AuthModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}

function UserIcon() {
  return (
    <svg className="h-4 w-4 shrink-0 text-indigo-500 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
    </svg>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-3.5 w-3.5 shrink-0 text-muted transition-transform ${open ? "rotate-180" : ""}`}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
    </svg>
  );
}
