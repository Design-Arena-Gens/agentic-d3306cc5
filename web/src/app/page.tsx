"use client";

import Image from "next/image";
import { products, formatCurrencyVND } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function Home() {
  const { addItem } = useCart();
  return (
    <div>
      <h1 className="mb-6 text-3xl font-semibold">S?n ph?m n?i b?t</h1>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <div key={p.id} className="group rounded-xl border p-3 transition-shadow hover:shadow-lg">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-zinc-100">
              <Image src={p.image} alt={p.name} fill className="object-cover transition-transform group-hover:scale-105" />
            </div>
            <div className="mt-3 space-y-1">
              <h3 className="text-lg font-medium">{p.name}</h3>
              <p className="line-clamp-2 text-sm text-zinc-600">{p.description}</p>
              <div className="flex items-center justify-between pt-2">
                <span className="text-base font-semibold">{formatCurrencyVND(p.price)}</span>
                <button
                  onClick={() => addItem({ productId: p.id, name: p.name, price: p.price, image: p.image })}
                  className="rounded-full bg-black px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
                >
                  Th?m v?o gi?
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
