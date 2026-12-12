"use client";

import type { Product } from "@/lib/cms";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { ProductCard } from "./product-card";

export function WishlistView({ products }: { products: Product[] }) {
  const { wishlist } = useStore();
  const items = wishlist.flatMap((s) => products.filter((p) => p.slug === s));
  if (items.length === 0) {
    return (
      <div className="mt-10 rounded-3xl border border-dashed border-cream-400 bg-cream-50 p-12 text-center">
        <p className="font-display text-2xl text-navy-900">Chưa có sản phẩm yêu thích</p>
        <p className="mt-2 text-sm text-ink-500">Bấm biểu tượng trái tim trên sản phẩm để lưu lại.</p>
        <Button href="/catalogue" variant="gold" className="mt-6">Xem catalogue</Button>
      </div>
    );
  }
  return (
    <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((p) => <ProductCard key={p.slug} product={p} />)}
    </div>
  );
}
