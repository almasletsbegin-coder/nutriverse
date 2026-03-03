"use client";

import React, { useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { RecipeProps } from "../utils/types";

const RecipeCard: React.FC<RecipeProps> = ({ recipe }) => {
  const [liked, setLiked] = useState(false);

  const toggleFavourite = () => {
    const stored = JSON.parse(
      localStorage.getItem("favourites") || "[]"
    );

    if (!liked) {
      stored.push({
        name: recipe.label,
        image: recipe.image,
        healthLabels: recipe.healthLabels,
      });
      localStorage.setItem("favourites", JSON.stringify(stored));
    } else {
      const updated = stored.filter(
        (item: any) => item.name !== recipe.label
      );
      localStorage.setItem("favourites", JSON.stringify(updated));
    }

    setLiked(!liked);
  };

  return (
    <Card className="flex flex-col md:flex-row overflow-hidden hover:shadow-lg transition">

      {/* 🖼️ IMAGE (FULL & WIDE LIKE REFERENCE) */}
      <div className="w-full md:w-[40%] h-[230px] md:h-[260px] overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.label}
          className="w-full h-full object-cover"
        />
      </div>

      {/* 📄 CONTENT */}
      <div className="flex flex-col gap-3 px-6 py-8 md:w-[60%]">
        <CardTitle className="text-secondaryColor">
          {recipe.label}
        </CardTitle>

        <CardDescription>
          Health Labels: {recipe.healthLabels.join(", ")}
        </CardDescription>

        <a
          href={recipe.url}
          target="_blank"
          className="w-fit rounded px-5 py-2 bg-primaryColor text-white"
        >
          View Recipe
        </a>

        {/* 🤍 ↔ ❤️ Favourite Toggle */}
        <button
          onClick={toggleFavourite}
          className="mt-3 text-2xl w-fit"
        >
          {liked ? (
            <FaHeart className="text-red-500" />
          ) : (
            <FaRegHeart className="text-gray-400" />
          )}
        </button>
      </div>
    </Card>
  );
};

export default RecipeCard;