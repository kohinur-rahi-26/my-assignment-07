
"use client";

import { IProducts } from "@/TYPES/type";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import ProductCard from "./ProductCard";

const CategoryProductsc = ({
  products,
}: {
  products: IProducts[];
}) => {
  const [sortBy, setSortBy] = useState<string>("default");

  const sortedProducts = [...products];

  if (sortBy === "low") {
    sortedProducts.sort((a, b) => a.today - b.today);
  } else if (sortBy === "high") {
    sortedProducts.sort((a, b) => b.today - a.today);
  }

  return (
    <div>
      <div className="flex items-center justify-end gap-2">
        <span className="text-xs text-gray-400">সাজান</span>

        <div className="relative rounded-md border border-gray-200 bg-white px-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="cursor-pointer appearance-none bg-transparent py-1.5 pl-1 pr-5 text-xs font-medium text-black outline-none"
          >
            <option value="default">ডিফল্ট</option>
            <option value="low">দাম: কম থেকে বেশি</option>
            <option value="high">দাম: বেশি থেকে কম</option>
          </select>

          <ChevronDown
            size={13}
            className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-blue-600"
          />
        </div>
      </div>

      {sortedProducts.length === 0 ? (
        <div className="flex min-h-[400px] flex-col items-center justify-center rounded-xl bg-white p-6 text-center">
          <p className="text-sm text-gray-500">
            এই ক্যাটাগরিতে কোনো পণ্য নেই অথবা ক্যাটাগরিটি সঠিক নয়।
          </p>
        </div>
      ) : (
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sortedProducts.map((product: IProducts) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryProductsc;