import AllProducts from "@/componetes/AllProductSection";
import Banner from "@/componetes/Banner";
import PricecreaseSection from "@/componetes/PricecreaseSection";
import PriceDecreaseSection from "@/componetes/PriceDecreaseSection";
import Image from "next/image";

export default function Home() {
  return (
     <main className="mx-auto max-w-7xl px-4 py-6 md:px-8">
      <Banner />
      <PricecreaseSection />
      <PriceDecreaseSection />
      <AllProducts />
    </main>
  
  );
}
