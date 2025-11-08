"use client";

import { Pizza } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CartWidget } from "./cart-widget";
import { Button } from "./ui/button";
import { useScroll } from "@/hooks/use-scroll";

export function Header() {
  const { scrollDirection } = useScroll();

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={cn(
        "fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] md:w-[65%] rounded-full bg-black/50 shadow-lg backdrop-blur-xl transition-all duration-300",
        scrollDirection === "down" ? "-translate-y-24" : "translate-y-0"
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <Pizza className="h-8 w-8 text-primary" />
          <span className="hidden text-xl font-bold tracking-tight text-foreground sm:inline-block">
            Pizza Palace
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <button onClick={() => handleScrollTo('home')} className="text-sm font-medium transition-colors hover:text-primary">Home</button>
          <button onClick={() => handleScrollTo('menu')} className="text-sm font-medium transition-colors hover:text-primary">Menu</button>
        </nav>
        <div className="flex items-center gap-4">
          <Button onClick={() => handleScrollTo('menu')} className="rounded-full">Order Online</Button>
          <CartWidget />
        </div>
      </div>
    </header>
  );
}
