"use client";

import { useEffect, useState } from "react";
import { Button } from "@heroui/react";
import { signOut, useSession } from "@/lib/auth-client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ICategory } from "@/TYPES/type";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [today, setToday] = useState("");

  const { data, isPending } = useSession();
  const handleSignOut = async()=>{
    await signOut()
  }
  const pathname = usePathname();




  const [isProfileOpen, setIsProfileOpen] = useState(false);

 



const [categories, setCategories] = useState<ICategory[]>([]);

useEffect(() => {
  const fetchCategories = async () => {
   
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/categories`
      );

      const data = await res.json();

        setCategories(data);

      
    
  };

  fetchCategories();
}, []);


 
  // Navigation Links
  const nav = (
  <>
    {categories.map((item) => {
      const isActive = pathname === `/category/${item.slug}`;

      return (
        <li key={item.id}>
          <Link
            href={`/category/${item.slug}`}
            onClick={() => setIsMenuOpen(false)}
            className={`flex items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition ${
              isActive
                ? "bg-green-100 text-green-700"
                : "text-gray-600 hover:bg-green-50 hover:text-green-700"
            }`}
          >
            <span>{item.icon}</span>
            <span>{item.nameBn}</span>
          </Link>
        </li>
      );
    })}
  </>
);
  // Authentication Links
  const authLinks = (
    <>
      <Link
        href="/sign-in"
        className="text-sm font-medium text-gray-700 hover:text-green-700"
      >
        সাইন ইন
      </Link>

      <Button className="bg-green-700 px-4 text-white hover:bg-green-800">
        <Link href="/sign-up">সাইন আপ</Link>
      </Button>
    </>
  );

  
  const formateDate = new Date().toLocaleDateString("bn-BD",{
    weekday :"long",
    day : "numeric",
    month : "long",
    year : "numeric"
  })

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white">

      {/* First Row - Logo & Authentication */}
      <header className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">

        {/* Logo */}
        <div className="flex items-center gap-3">

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <svg
              className="h-6 w-6 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>

         <Link href="/" className="flex items-center gap-2">
         <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-500 ">
          <Image
    src="/logo-icon.png"
    alt="বাজার দর Logo"
    width={20}
    height={20}
    className="object-contain"
  />
  </span>

 
  <div>
    <h2 className="text-lg font-bold text-gray-900">
      বাজার দর
    </h2>

    <span className="text-[10px] text-gray-500">
      {formateDate}
    </span>
  </div>

</Link>
        </div>
        

        {/* Right Side Authentication */}
    

        <div className="hidden items-center gap-4 sm:flex">

  {isPending ? (
    <p className="text-sm text-gray-500">Loading...</p>
  ) : data?.user ? (

    <div className="relative">

      {/* Profile Button */}
      <button
        onClick={() => setIsProfileOpen(!isProfileOpen)}
        className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-gray-100"
      >
        <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-green-100 font-bold text-green-700">
  {data.user.image ? (
    <img
      src={data.user.image}
      alt={data.user.name || "Profile"}
      className="h-full w-full rounded-full object-cover"
    />
  ) : (
    data.user.name?.charAt(0) || "U"
  )}
</span>

        <span className="font-medium text-gray-700">
          {data.user.name || "Profile"}
        </span>

        <span className="text-gray-500">
          {isProfileOpen ? "▲" : "▼"}
        </span>
      </button>

      {/* Dropdown Menu */}
      {isProfileOpen && (
        <div className="absolute right-0 top-12 z-50 w-48 rounded-xl border border-gray-200 bg-white p-2 shadow-lg">

          <Link
            href="/profile"
            onClick={() => setIsProfileOpen(false)}
            className="block rounded-lg px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700"
          >
           
            আমার প্রোফাইল
          </Link>

          

          <div className="my-1 border-t border-gray-100" />

          <button
            onClick={async () => {
              await signOut();
              setIsProfileOpen(false);
            }}
            className="w-full rounded-lg px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
          >
            সাইন আউট
          </button>

        </div>
      )}

    </div>

  ) : (
    authLinks
  )}

</div>
      </header>

    
{/* Second Row - Category Navigation */}
<div className="hidden border-t border-gray-100 md:block">
  <div className="mx-auto max-w-7xl px-4 md:px-8">
    <ul className="flex min-h-10 flex-wrap items-center justify-center gap-2">
      {nav}
    </ul>
  </div>
</div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-gray-200 bg-white md:hidden">

          <ul className="flex flex-col gap-1 p-3">
            {nav}

            <li className="mt-2 flex flex-col gap-3 border-t border-gray-100 pt-4">

              {isPending ? (
                <p className="text-sm text-gray-500">Loading...</p>
              ) : data?.user ? (
                <>
                  <Link href="/profile" onClick={() => setIsMenuOpen(false)}>
                    Profile
                  </Link>

                  <Button
                    onClick={async () => {
                      await signOut();
                      setIsMenuOpen(false);
                    }}
                    className="bg-red-50 text-red-600"
                  >
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Link
                    href="/sign-in"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    সাইন ইন
                  </Link>

                  <Button className="bg-green-700 text-white">
                    <Link
                      href="/sign-up"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      সাইন আপ
                    </Link>
                  </Button>
                </>
              )}

            </li>
          </ul>

        </div>
      )}

     

    </nav>
  );
}