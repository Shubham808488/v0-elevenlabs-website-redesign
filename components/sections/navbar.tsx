"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Products", href: "#products" },
  { label: "Use Cases", href: "#creative" },
  { label: "API", href: "#api" },
  { label: "Research", href: "#research" },
  { label: "Safety", href: "#safety" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b-3 border-foreground">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <div className="brutal-card-primary p-2">
              <svg
                viewBox="0 0 24 24"
                className="size-5 text-foreground"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <rect x="3" y="2" width="3" height="20" rx="0" />
                <rect x="10.5" y="6" width="3" height="12" rx="0" />
                <rect x="18" y="4" width="3" height="16" rx="0" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground uppercase">
              ElevenLabs
            </span>
          </div>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-4 py-2 text-sm font-bold uppercase tracking-wide text-foreground transition-colors hover:bg-chart-2"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Button 
            variant="ghost" 
            className="font-bold uppercase tracking-wide text-foreground hover:bg-muted"
          >
            Log In
          </Button>
          <button className="brutal-btn bg-primary px-6 py-2 text-sm">
            Sign Up
          </button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-foreground border-3 border-foreground"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </nav>

      <div
        className={cn(
          "overflow-hidden transition-all duration-300 md:hidden border-t-3 border-foreground bg-background",
          open ? "max-h-96" : "max-h-0 border-t-0"
        )}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-3 py-3 text-sm font-bold uppercase tracking-wide text-foreground transition-colors hover:bg-chart-2"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-4 flex flex-col gap-3">
            <Button variant="ghost" className="justify-start font-bold uppercase">
              Log In
            </Button>
            <button className="brutal-btn bg-primary px-6 py-3 text-sm w-full">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
