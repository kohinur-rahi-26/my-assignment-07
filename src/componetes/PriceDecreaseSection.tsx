














"use client";

import { IProducts } from "@/TYPES/type";
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { TrendingDown } from "lucide-react";

const PriceDecreaseSection = () => {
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

        

        // Top Decreased Products
        const decreased = data
          .filter((item) => item.change.dir === "down")
          .sort((a, b) => a.change.pct - b.change.pct)
          .slice(0, 6);

    
        setTopDecreasedProducts(decreased);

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


 

      {/* Price Decreased */}
      <div className="mx-auto max-w-6xl">

        <div className="mb-5 flex items-center gap-2">
          <div className="rounded-lg bg-green-50 p-2 text-green-600">
            <TrendingDown size={20} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-800">
              আজ দাম কমেছে
            </h2>
            <p className="text-xs text-gray-500">
              যেসব পণ্যের দাম কমেছে
            </p>
          </div>
        </div>

        {topDecreasedProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {topDecreasedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500">
            বর্তমানে দাম কমেছে এমন কোনো পণ্য নেই।
          </p>
        )}
        

       </div>

    </section>
  );
};

export default PriceDecreaseSection;
