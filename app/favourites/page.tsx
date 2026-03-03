"use client";

import { useEffect, useState } from "react";
import Layout from "../components/Layout/Layout";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

export default function FavouritesPage() {
  const [favourites, setFavourites] = useState<any[]>([]);

  useEffect(() => {
    const stored = JSON.parse(
      localStorage.getItem("favourites") || "[]"
    );
    setFavourites(stored);
  }, []);

  // ❌ remove favourite
  const removeFavourite = (name: string) => {
    const updated = favourites.filter(
      (item) => item.name !== name
    );

    setFavourites(updated);
    localStorage.setItem(
      "favourites",
      JSON.stringify(updated)
    );
  };

  return (
    <Layout>
      <section className="mt-36 px-6 md:w-[900px] mx-auto">
        <h2 className="text-5xl font-semibold text-secondaryColor mb-10">
          ❤️ My Favourites
        </h2>

        {favourites.length === 0 ? (
          <p className="text-gray-500 text-lg">
            No favourites added yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {favourites.map((item) => (
              <Card
                key={item.name}
                className="hover:shadow-lg transition relative"
              >
                <CardHeader>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-40 w-full object-cover rounded-md"
                  />

                  {/* ❌ REMOVE BUTTON */}
                  <button
                    onClick={() => removeFavourite(item.name)}
                    className="absolute top-3 right-3 bg-white rounded-full px-2 py-1 text-red-500 text-sm font-bold hover:scale-110 transition"
                    title="Remove from favourites"
                  >
                    ❌
                  </button>

                  <CardTitle className="mt-3">
                    {item.name}
                  </CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
}