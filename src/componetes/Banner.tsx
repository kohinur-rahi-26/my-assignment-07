
"use client";

import {  Card } from "@heroui/react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Banner() {
    const formateDate = new Date().toLocaleDateString("bn-BD",{
    weekday :"long",
    day : "numeric",
    month : "long",
    year : "numeric"
  })

  return (
    <Card className="w-full overflow-hidden rounded-2xl border border-gray-200 bg-[#f8fbf8] shadow-none">
      <div className="flex min-h-[283px] items-center justify-between gap-4 px-5 py-5 sm:px-8 md:px-10">

        {/* Left Content */}
        <div className="max-w-3xl space-y-2">
             <span className="text-[10px] text-green-500">
      {formateDate}
         </span>
            


          <h1 className="text-xl font-bold text-gray-800 sm:text-2xl">
            আজকের বাজারের দাম এক নজরে
          </h1>

          <p className="max-w-xl text-xs leading-5 text-gray-500 sm:text-sm">
            চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার দাম — বাজারভিত্তিক বিস্তারিত, গড়, সর্বনিম্ন-সর্বাধিক এবং দামের পরিবর্তন এক জায়গায়।
          </p>

            <div className="pt-1">
  <Link
    href={"/#all-products"}
    className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-green-700"
  >
    <span>সব পণ্য দেখুন</span>
    <ArrowRight size={15} />
  </Link>
</div>
         
        </div>

      
<div className="hidden shrink-0 sm:block">
  <Image
    src="/bazar-hero.png"
    alt="Bazar Dor Banner"
    width={200}
    height={200}
    className="h-auto w-100 object-contain"
  
  />
</div>

      </div>
    </Card>
  );
}
