

"use client";

import { IProducts } from "@/TYPES/type";
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { TrendingUp } from "lucide-react";

const PriceIncreaseSection = () => {
  const [topIncreasedProducts, setTopIncreasedProducts] =
    useState<IProducts[]>([]);

  const [topDecreasedProducts, setTopDecreasedProducts] =
    useState<IProducts[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/products`
        );

        if (!res.ok) throw new Error("Failed to fetch products");

        const data: IProducts[] = await res.json();

        // Top Increased Products
        const increased = data
          .filter((item) => item.change.dir === "up")
          .sort((a, b) => b.change.pct - a.change.pct)
          .slice(0, 6);

       

        setTopIncreasedProducts(increased);
   
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="py-10 text-center text-sm text-gray-500">
        Loading products...
      </div>
    );
  }

  return (
    <section className="space-y-10 bg-[#f3f8f4] px-4 py-8 md:px-8">

      {/* Price Increased */}
      <div className="mx-auto max-w-6xl">

        <div className="mb-5 flex items-center gap-2">
          <div className="rounded-lg bg-red-50 p-2 text-red-500">
            <TrendingUp size={20} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-800">
              মূল্য বৃদ্ধি
            </h2>
            <p className="text-xs text-gray-500">
              যেসব পণ্যের দাম বেড়েছে
            </p>
          </div>
        </div>

        {topIncreasedProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {topIncreasedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500">
            বর্তমানে মূল্য বৃদ্ধি পাওয়া কোনো পণ্য নেই।
          </p>
        )}

      </div>

      

    </section>
  );
};

export default PriceIncreaseSection;

