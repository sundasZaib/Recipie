import React from "react";
import Link from "next/link";

export default function DishCard({ id, name, image }) {
  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition-all">
   <Link href={`/recipie/${id}`}>

        <img src={image} alt={name} className="w-full h-48 object-cover" />
      </Link>
      <div className="p-4 text-center">
        <h2 className="text-lg font-semibold mb-2">{name}</h2>
      </div>
    </div>
  );
}
