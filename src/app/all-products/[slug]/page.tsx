
import Link from "next/link";

import {
  ChevronRight,
  MapPin,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
// import { notFound } from "next/navigation";
import { notFound } from "next/navigation";
import { IProducts } from "@/TYPES/type";


const ProductDetailsPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const {slug } = await params;


 const res = await fetch(
  `${process.env.NEXT_PUBLIC_API_URL}/products?slug=${encodeURIComponent(slug)}`,
  { cache: "no-store" }
);

if (!res.ok) notFound();

const result: IProducts[] = await res.json();
const product = Array.isArray(result) ? result[0] : undefined;

if (!product) notFound();

  const marketPrices = product.markets ?? [];
  const minPrice =
    marketPrices.length > 0
      ? Math.min(...marketPrices.map((item) => item.min))
      : 0;
  const maxPrice =
    marketPrices.length > 0
      ? Math.max(...marketPrices.map((item) => item.max))
      : 0;
  const avgPrice =
    marketPrices.length > 0
      ? marketPrices.reduce(
          (total, item) => total + (item.min + item.max) / 2,
          0
        ) / marketPrices.length
      : 0;

  return (
    <main className="min-h-screen bg-[#f1f6f2] px-4 py-8">
      <div className="mx-auto max-w-6xl">

        {/* Breadcrumb */}
        <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-gray-500">
          <Link href="/" className="hover:text-green-700">
            হোম
          </Link>

          <ChevronRight size={13} />

          <Link
  href={`/category/${product.category}`}
  className="hover:text-green-700"
>
  {product.categoryNameBn}
</Link>

<ChevronRight size={13} />

<span className="font-medium text-gray-800">
  {product.nameBn}
</span>
        </nav>

        {/* Product Header */}
       <section className="mb-5 flex flex-col justify-between gap-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">

          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#f2f5f2] text-3xl">
              {product.categoryIcon}
            </div>

            <div>
              <h1 className="text-xl font-bold text-gray-800">
                {product.nameBn}
              </h1>

              <p className="mt-1 text-xs text-gray-500">
  প্রতি {product.unit === "kg" ? "কেজি" : product.unit} {product.categoryNameBn}
</p>

              <p className="mt-1 text-xs text-gray-500">
  {product.today > product.yesterday
    ? `গতকালের তুলনায় আজ দাম বেড়েছে · ${(
        product.today - product.yesterday
      ).toLocaleString("bn-BD")} টাকা`
    : product.today < product.yesterday
    ? `গতকালের তুলনায় আজ দাম কমেছে · ${(
        product.yesterday - product.today
      ).toLocaleString("bn-BD")} টাকা`
    : "গতকালের তুলনায় আজ দাম অপরিবর্তিত"}
</p>
            </div>
          </div>

          {/* Current Price */}
          <div className="min-w-36 rounded-xl bg-[#f3f7f4] p-4 text-center">
            <p className="text-xs text-gray-500">
              বর্তমান বাজার দর
            </p>

            <h2 className="mt-1 text-2xl font-bold text-gray-800">
              {product.today.toLocaleString("bn-BD")}
            </h2>

            <p className="text-xs text-gray-500">
               {product.unit === "kg" ? "কেজি" : product.unit}/টাকা
            </p>

           <p
  className={`mt-2 flex items-center justify-center gap-1 text-xs font-semibold ${
    product.change?.dir === "up"
      ? "text-red-500"
      : "text-green-600"
  }`}
>
  {product.change?.dir === "up" ? (
    <TrendingUp size={13} />
  ) : (
    <TrendingDown size={13} />
  )}

  {product.change?.pct ?? 0}%
</p>
          </div>
        </section>

        {/* Price Summary */}
        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

          <h2 className="mb-4 text-base font-bold text-gray-800">
            দামের সারসংক্ষেপ
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

            {/* Minimum Price */}
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="text-xs text-gray-500">
                সর্বনিম্ন দাম
              </p>

              <h3 className="mt-1 text-xl font-bold text-green-600">
                {minPrice.toLocaleString("bn-BD")}টাকা
              </h3>

              <p className="mt-1 text-xs text-gray-500">
               সবচেয়ে কম দামের বাজার        
              </p>
            </div>

            {/* Maximum Price */}
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="text-xs text-gray-500">
               সর্বাধিক দাম
              </p>

              <h3 className="mt-1 text-xl font-bold text-red-500">
                {maxPrice.toLocaleString("bn-BD")}টাকা
              </h3>

              <p className="mt-1 text-xs text-gray-500">
             সবচেয়ে বেশি দামের বাজার
              </p>
            </div>

            {/* Average Price */}
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="text-xs text-gray-500">
                গড় দাম
              </p>

              <h3 className="mt-1 text-xl font-bold text-green-600">
                {avgPrice.toLocaleString("bn-BD", {
                   maximumFractionDigits: 0,
                }
                )}টাকা
    
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                প্রতি {product.unit}-এর হিসাবে
              </p>
            </div>

          </div>

          {/* Market Table */}
          <div className="mt-6">

            <h2 className="mb-4 text-base font-bold text-gray-800">
              বাজারভিত্তিক আজকের দাম
            </h2>

            <div className="overflow-hidden rounded-xl border border-gray-200">

              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-sm">

                  <thead className="bg-[#f8faf8] text-gray-600">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold">
                        বাজার
                      </th>

                      <th className="px-4 py-3 text-left font-semibold">
                        বিভাগ
                      </th>

                      <th className="px-4 py-3 text-right font-semibold">
                        সর্বনিম্ন
                      </th>

                      <th className="px-4 py-3 text-right font-semibold">
                        সর্বাধিক
                      </th>

                      <th className="px-4 py-3 text-right font-semibold">
                        গড়
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {product.markets.map((item, index) => (
                      <tr
                        key={`${item.market}-${index}`}
                        className={`border-t border-gray-200 transition hover:bg-green-50 ${
                          index % 2 === 0
                            ? "bg-white"
                            : "bg-[#f1f5f2]"
                        }`}
                      >
                        <td className="px-4 py-3 text-left font-medium text-gray-700">
                          <span className="flex items-center gap-2">
                            <MapPin
                              size={13}
                              className="text-green-600"
                            />
                            {item.market}
                          </span>
                        </td>

                        <td className="px-4 py-3 text-left text-gray-600">
                          {item.division}
                        </td>

                        <td className="px-4 py-3 text-right text-gray-700">
                          {item.min.toLocaleString("bn-BD")}টাকা
                        </td>

                        <td className="px-4 py-3 text-right text-gray-700">
                          {item.max.toLocaleString('bn-BD')}টাকা
                        </td>

                        <td className="px-4 py-3 text-right font-semibold text-gray-800">
                          {((item.min + item.max) / 2).toLocaleString("bn-BD",{
                            minimumFractionDigits : 0,
                          })}টাকা
                        </td>
                      </tr>
                    ))}

                    {product.markets.length === 0 && (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-4 py-8 text-center text-gray-500"
                        >
                          কোনো বাজারের তথ্য পাওয়া যায়নি।
                        </td>
                      </tr>
                    )}
                  </tbody>

                </table>
              </div>

            </div>
          </div>
        </section>

       

      </div>
    </main>
  );
};

export default ProductDetailsPage;
