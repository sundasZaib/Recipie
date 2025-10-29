"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function Page({ params }) {
 
  const { id } = React.use(params);
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    async function getRecipe() {
      const res = await fetch(`https://dummyjson.com/recipes/${id}`);
      const data = await res.json();
      setRecipe(data);
    }
    getRecipe();
  }, [id]);

  if (!recipe) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="p-10 max-w-4xl mx-auto bg-white rounded-xl shadow-lg">
      <img
        src={recipe.image}
        alt={recipe.name}
        className="w-full h-[400px] object-cover rounded-xl mb-6"
      />
      <h1 className="text-3xl font-bold mb-3">{recipe.name}</h1>

      <h2 className="text-xl font-semibold mt-6 mb-2">Ingredients</h2>
      <ul className="list-disc list-inside text-gray-700">
        {recipe.ingredients?.map((ingredient, i) => (
          <li key={i}>{ingredient}</li>
        ))}
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">Instructions</h2>
      <ul className="list-disc list-inside text-gray-700">
        {recipe.instructions?.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ul>

      <div className="mt-8 text-center">
        <Link href="/recipie">
          <button className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-md">
            Go Back
          </button>
        </Link>
      </div>
    </div>
  );
}
