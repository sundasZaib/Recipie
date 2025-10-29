"use client";
import React, { useEffect, useState } from "react";
import DishCard from "../Components/DishCard";

export default function Page() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    async function getRecipes() {
      const res = await fetch("https://dummyjson.com/recipes");
      const data = await res.json();
      setRecipes(data.recipes.slice(0, 30));
    }
    getRecipes();
  }, []);

  return (
    <div className="p-20">
      <div className="grid grid-cols-3 gap-5">
        {recipes.map((i) => (
          <DishCard key={i.id} id={i.id} name={i.name} image={i.image} />
        ))}
      </div>
    </div>
  );
}
