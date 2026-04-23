"use client";

import { useEffect, useState } from "react";
import { Animal } from "@/types";
import AnimalTable from "@/components/AnimalTable";
import AnimalForm from "@/components/AnimalForm";

export default function AdminPage() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingAnimal, setEditingAnimal] = useState<Animal | undefined>(undefined);

  const fetchAnimals = async () => {
    setLoading(true);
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

  useEffect(() => {
    fetchAnimals();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this animal?")) return;
    
    try {
      const res = await fetch(`/api/animals/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      fetchAnimals();
    } catch (error) {
      alert("Error deleting animal");
    }
  };

  const handleEdit = (animal: Animal) => {
    setEditingAnimal(animal);
    setShowForm(true);
  };

  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-semibold leading-6 text-gray-900">Animals Administration</h1>
          <p className="mt-2 text-sm text-gray-700">
            Manage the animals database. You can add, edit, or delete entries.
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button
            onClick={() => {
              setEditingAnimal(undefined);
              setShowForm(true);
            }}
            className="block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            ➕ Add new animal
          </button>
        </div>
      </div>
      
      {loading ? (
        <div className="mt-8 flex justify-center"><div className="animate-spin h-8 w-8 border-4 border-indigo-600 border-t-transparent rounded-full"></div></div>
      ) : (
        <AnimalTable 
          animals={animals} 
          isAdmin={true} 
          onEdit={handleEdit} 
          onDelete={handleDelete} 
        />
      )}

      {showForm && (
        <AnimalForm
          initialData={editingAnimal}
          onSuccess={() => {
            setShowForm(false);
            fetchAnimals();
          }}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
