
"use client";

import Marquee from "react-fast-marquee";

const PRICE_LIST = [
  { icon: "🍚", name: "চাল", price: "৬৫/কেজি", change: "১.৫%", up: true },
  { icon: "🫘", name: "মসুর ডাল", price: "১২০/কেজি", change: "২.২%", up: false },
  { icon: "🛢️", name: "সয়াবিন তেল", price: "১৭০/লিটার", change: "০.৮%", up: true },
  { icon: "🥬", name: "আলু", price: "৩০/কেজি", change: "১.২%", up: false },
  { icon: "🐟", name: "রুই মাছ", price: "৩৫০/কেজি", change: "২.৫%", up: true },
  { icon: "🥚", name: "ডিম", price: "৫৫/হালি", change: "১.৪%", up: true },
];

export default function Marque() {
  return (
    <div className="  border-t border-gray-100 bg-gray-50 py-2">
      <Marquee
        pauseOnHover={true}
        speed={45}
        gradient={false}
        autoFill={true}
      >
        {PRICE_LIST.map((item) => (
          <div
            key={item.name}
            className="mx-5 flex shrink-0 items-center gap-2 text-xs"
          >
            <span>{item.icon}</span>

            <span className="font-medium text-gray-700">
              {item.name}
            </span>

            <span className="font-semibold text-gray-800">
              {item.price}
            </span>

            <span
              className={
                item.up
                  ? "font-semibold text-green-600"
                  : "font-semibold text-red-500"
              }
            >
              {item.up ? "▲" : "▼"} {item.change}
            </span>
          </div>
        ))}
      </Marquee>
    </div>
  );
}
