"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const { count } = useCart();
  return (
    <header className="sticky top-0 z-20 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-semibold">D?p Store</Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/" className="hover:underline">S?n ph?m</Link>
          <Link href="/cart" className="relative inline-flex items-center gap-2 rounded-full border px-4 py-2 hover:bg-zinc-50">
            <span>Gi? h?ng</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-black px-1 text-xs font-medium text-white">
              {count}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
