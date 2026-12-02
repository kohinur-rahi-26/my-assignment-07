
"use client";

import { IProducts } from "@/TYPES/type";
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

const AllProducts = () => {
  const [products, setProducts] = useState<IProducts[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/products`
        );

        if (!res.ok) throw new Error("Failed to fetch products");

        const data: IProducts[] = await res.json();

        setProducts(data);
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
      <p className="py-10 text-center text-gray-500">
        Loading products...
      </p>
    );
  }

  return (
    <section id="all-products" className="bg-[#f3f8f4] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-6xl">

        <div className="mb-5">
          <h2 className="text-xl font-bold text-gray-800">
            সব পণ্য
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            মোট ৩৩টি পণ্য দেখানো হচ্ছে
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
        

      </div>
    </section>
  );
};

export default AllProducts;
