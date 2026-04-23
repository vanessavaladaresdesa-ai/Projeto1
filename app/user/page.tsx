"use client";

import { useEffect, useState } from "react";
import { Animal } from "@/types";
import AnimalTable from "@/components/AnimalTable";

export default function UserPage() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnimals = async () => {
      try {
        const res = await fetch("/api/animals");
        const data = await res.json();
        setAnimals(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to fetch animals", error);
        setAnimals([]);
      } finally {
        setLoading(false);
      }
    };
    fetchAnimals();
  }, []);

  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-semibold leading-6 text-gray-900">Animals Directory</h1>
          <p className="mt-2 text-sm text-gray-700">
            A list of all the animals in our database. Read-only view.
          </p>
        </div>
      </div>
      {loading ? (
        <div className="mt-8 flex justify-center"><div className="animate-spin h-8 w-8 border-4 border-indigo-600 border-t-transparent rounded-full"></div></div>
      ) : (
        <AnimalTable animals={animals} isAdmin={false} />
      )}
    </div>
  );
}
