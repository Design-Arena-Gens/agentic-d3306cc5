"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatCurrencyVND } from "@/data/products";

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const total = subtotal; // shipping included free for demo

  if (items.length === 0 && status === "idle") {
    return (
      <div>
        <h1 className="mb-2 text-3xl font-semibold">Thanh to?n</h1>
        <p className="text-zinc-600">Gi? h?ng tr?ng.</p>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="text-center">
        <h1 className="mb-2 text-3xl font-semibold">??t h?ng th?nh c?ng!</h1>
        <p className="text-zinc-600">C?m ?n b?n ?? mua s?m t?i D?p Store.</p>
      </div>
    );
  }

  function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setStatus("success");
    clear();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <form onSubmit={placeOrder} className="space-y-4 lg:col-span-2">
        <h1 className="text-3xl font-semibold">Thanh to?n</h1>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm">H? v? t?n</label>
            <input className="mt-1 w-full rounded-lg border px-3 py-2" required />
          </div>
          <div>
            <label className="text-sm">S? ?i?n tho?i</label>
            <input className="mt-1 w-full rounded-lg border px-3 py-2" required />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm">??a ch?</label>
            <input className="mt-1 w-full rounded-lg border px-3 py-2" required />
          </div>
        </div>
        <button type="submit" className="rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800">
          ??t h?ng
        </button>
      </form>
      <aside className="h-fit rounded-xl border p-4">
        <h2 className="mb-3 text-lg font-semibold">T?m t?t ??n h?ng</h2>
        <div className="space-y-2 text-sm">
          {items.map((i) => (
            <div key={`${i.productId}|${i.selectedColor}|${i.selectedSize}`} className="flex justify-between">
              <span>
                {i.name} x{i.quantity}
              </span>
              <span>{formatCurrencyVND(i.price * i.quantity)}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-medium">T?ng</span>
          <span className="text-base font-semibold">{formatCurrencyVND(total)}</span>
        </div>
        <p className="mt-2 text-xs text-zinc-500">Mi?n ph? v?n chuy?n (demo).</p>
      </aside>
    </div>
  );
}
