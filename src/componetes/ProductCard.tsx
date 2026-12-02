
"use client";

import { IProducts } from "@/TYPES/type";
import { Card, Chip } from "@heroui/react";
import { TrendingDown, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function ProductCard({
  product,
}: {
  product: IProducts;
}) {
  const isUp = product.change.dir === "up";
  const isDown = product.change.dir === "down";


  const unitName: Record<string, string> = {
  kg: "কেজি",
  litre: "লিটার",
  dozen: "ডজন",
  gram: "গ্রাম",
  piece: "পিস",
  maund: "মণ",
};

  return (
    <Link href={`/all-products/${product.slug}`} className="block">
      <Card className="rounded-xl border border-[#e7eee8] bg-white shadow-none transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
        <Card.Content className="p-4">

          {/* Product Information */}
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f3f7f2] text-2xl">
              {product.image}
            </div>

            <div>
              <h3 className="text-sm font-bold text-gray-800">
                {product.nameBn}
              </h3>

              <p className="mt-1 text-xs text-gray-500">
  প্রতি {unitName[product.unit] || product.unit}
</p>
            </div>
          </div>

          {/* Price Information */}
          <div className="mt-5 flex items-end justify-between">
            <div>
              <p className="text-xs text-gray-500">
                আজকের দাম
              </p>

              <p className="mt-1 text-lg font-bold text-gray-900">
                ৳{product.today.toLocaleString("bn-BD")}
                <span className="text-xs font-normal text-gray-600">
                  টাকা
                </span>
              </p>
            </div>

            {/* Price Change */}
            <Chip
              size="sm"
              variant="soft"
              color={isDown ? "success" : isUp ? "danger" : "default"}
              className="h-6 gap-1 px-2 text-[10px] font-semibold"
            >
              {isUp ? (
                <TrendingUp size={12} />
              ) : isDown ? (
                <TrendingDown size={12} />
              ) : null}

              {product.change.pct}%
            </Chip>
          </div>

        </Card.Content>
      </Card>
    </Link>
  );
}
