import CategoryProductsc from '@/componetes/CategoryProductsc';
import { ICategory, IProducts } from '@/TYPES/type';
import React from 'react';

const CategoryDetailsPage = async({params,}: {params:Promise<{slug:string}>}) => {
    const{slug}= await params;
    // console.log(slug)
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products?category=${slug}`,);
    const products:IProducts[]= await res.json()
    // console.log(products)
    const resCategory= await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories/${slug}`)
    const category:ICategory = await resCategory.json()
    return (
        <div className="min-h-screen bg-[#f1f6f2] px-4 py-6">
    <div className="mx-auto max-w-6xl space-y-3">

      {/* Category Header */}
      <div className="flex items-center gap-3 rounded-xl border border-[#e1ebe3] bg-white/80 px-4 py-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f1f5f1] text-2xl">
          {products[0]?.categoryIcon || ""}
        </div>

        <div>
          <h2 className="text-base font-bold text-gray-800">
            {products[0]?.categoryNameBn || ""}
          </h2>

          <p className="text-[10px] text-gray-500">
            প্রতি পণ্যের বাজার দর ও পরিবর্তন
          </p>
        </div>
      </div>
      <CategoryProductsc products ={products}></CategoryProductsc>

    </div>
  </div>
    );
};

export default CategoryDetailsPage;