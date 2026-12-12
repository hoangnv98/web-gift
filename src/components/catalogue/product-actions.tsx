"use client";

import { useState } from "react";
import { Check, Heart, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { COMPANY } from "@/lib/company";
import { store, useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";

/**
 * Mở Zalo của công ty để khách hỏi giá. Zalo không cho điền sẵn tin nhắn,
 * nên copy sẵn câu "Báo giá set TQ-xx" để khách chỉ việc dán.
 */
export function ZaloQuoteButton({ code, size = "md", className, label = "Báo giá qua Zalo" }: { code: string; size?: "sm" | "md" | "lg"; className?: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      variant="ruby"
      size={size}
      className={className}
      title={`Mở Zalo ${COMPANY.hotline}, mã ${code} được copy sẵn để dán vào tin nhắn`}
      onClick={() => {
        navigator.clipboard?.writeText(`Báo giá set ${code}`).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 2500); }, () => {});
        window.open(COMPANY.zalo, "_blank", "noopener,noreferrer");
      }}
    >
      {copied ? <><Check className="size-4" /> Đã copy mã {code}</> : <><MessageCircle className="size-4" /> {label}</>}
    </Button>
  );
}

export function WishlistButton({ slug, className, iconOnly = false }: { slug: string; className?: string; iconOnly?: boolean }) {
  const { wishlist } = useStore();
  const on = wishlist.includes(slug);
  return (
    <button
      type="button"
      onClick={() => store.toggleWishlist(slug)}
      aria-pressed={on}
      aria-label={on ? "Bỏ yêu thích" : "Thêm vào yêu thích"}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full transition-all duration-300",
        iconOnly ? "size-10 bg-white/90 text-ruby-700 shadow-md ring-1 ring-navy-900/10 hover:bg-white" : "h-11 border border-navy-200 px-5 text-sm font-semibold text-navy-900 hover:border-ruby-700 hover:text-ruby-700",
        on && !iconOnly && "border-ruby-700 text-ruby-700",
        className,
      )}
    >
      <Heart className={cn("size-4", on && "fill-ruby-700 text-ruby-700")} />
      {!iconOnly && (on ? "Đã yêu thích" : "Yêu thích")}
    </button>
  );
}
