"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatCurrencyVND } from "@/data/products";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <div className="text-center">
        <h1 className="mb-2 text-3xl font-semibold">Gi? h?ng</h1>
        <p className="text-zinc-600">Ch?a c? s?n ph?m n?o.</p>
        <div className="mt-6">
          <Link href="/" className="rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800">
            Ti?p t?c mua s?m
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-4">
        {items.map((item) => (
          <div key={`${item.productId}|${item.selectedColor}|${item.selectedSize}`} className="flex gap-4 rounded-xl border p-3">
            <div className="relative h-28 w-36 shrink-0 overflow-hidden rounded-lg bg-zinc-100">
              <Image src={item.image} alt={item.name} fill className="object-cover" />
            </div>
            <div className="flex flex-1 justify-between gap-6">
              <div>
                <h3 className="text-base font-medium">{item.name}</h3>
                {(item.selectedColor || item.selectedSize) && (
                  <p className="mt-1 text-sm text-zinc-600">{item.selectedColor} {item.selectedSize && `? size ${item.selectedSize}`}</p>
                )}
                <button
                  onClick={() => removeItem(item.productId, `${item.productId}|${item.selectedColor ?? "-"}|${item.selectedSize ?? "-"}`)}
                  className="mt-2 text-sm text-red-600 hover:underline"
                >
                  X?a
                </button>
              </div>
              <div className="text-right">
                <p className="font-semibold">{formatCurrencyVND(item.price)}</p>
                <div className="mt-2 inline-flex items-center gap-2 rounded-full border px-2 py-1">
                  <button onClick={() => updateQuantity(item.productId, item.quantity - 1, `${item.productId}|${item.selectedColor ?? "-"}|${item.selectedSize ?? "-"}`)} className="px-2">-</button>
                  <span className="min-w-6 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.productId, item.quantity + 1, `${item.productId}|${item.selectedColor ?? "-"}|${item.selectedSize ?? "-"}`)} className="px-2">+</button>
                </div>
                <p className="mt-2 text-sm text-zinc-600">T?ng: {formatCurrencyVND(item.price * item.quantity)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <aside className="sticky top-24 h-fit rounded-xl border p-4">
        <h2 className="mb-3 text-lg font-semibold">T?m t?nh</h2>
        <div className="flex items-center justify-between">
          <span>T?ng ti?n</span>
          <span className="text-base font-semibold">{formatCurrencyVND(subtotal)}</span>
        </div>
        <Link href="/checkout" className="mt-4 block rounded-full bg-black px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-zinc-800">
          Thanh to?n
        </Link>
        <p className="mt-2 text-xs text-zinc-500">Ch?a bao g?m ph? v?n chuy?n.</p>
      </aside>
    </div>
  );
}
