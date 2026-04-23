"use client";

import { Animal } from "@/types";
import Image from "next/image";

interface AnimalTableProps {
  animals: Animal[];
  isAdmin: boolean;
  onEdit?: (animal: Animal) => void;
  onDelete?: (id: string) => void;
}

export default function AnimalTable({ animals, isAdmin, onEdit, onDelete }: AnimalTableProps) {
  return (
    <div className="mt-8 flow-root">
      <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
          <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
            <table className="min-w-full divide-y divide-gray-300">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                    Image
                  </th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                    Name
                  </th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                    Average Weight (kg)
                  </th>
                  {isAdmin && (
                    <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                      <span className="sr-only">Actions</span>
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {animals.map((animal) => (
                  <tr key={animal.id}>
                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm sm:pl-6">
                      <div className="h-16 w-16 relative rounded-md overflow-hidden bg-gray-100">
                        {animal.image ? (
                          <Image src={animal.image} alt={animal.name} fill className="object-cover" />
                        ) : (
                          <div className="flex items-center justify-center h-full text-gray-400">No Img</div>
                        )}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-900">{animal.name}</td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{animal.average_weight}</td>
                    {isAdmin && (
                      <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                        <button
                          onClick={() => onEdit?.(animal)}
                          className="text-indigo-600 hover:text-indigo-900 mr-4"
                        >
                          Edit<span className="sr-only">, {animal.name}</span>
                        </button>
                        <button
                          onClick={() => onDelete?.(animal.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Delete<span className="sr-only">, {animal.name}</span>
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
                {animals.length === 0 && (
                  <tr>
                    <td colSpan={isAdmin ? 4 : 3} className="px-3 py-8 text-center text-sm text-gray-500">
                      No animals found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
