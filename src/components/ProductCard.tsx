"use client";

import Link from "next/link";
import { Product } from "@/interfaces/product";
import FavoriteButton from "./FavoriteButton";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  return (
    <div className="border rounded-lg shadow p-4 hover:shadow-lg transition">
      <h2 className="text-lg font-semibold mb-2">{product.title}</h2>
      <p className="text-gray-600 mb-2">Marca: {product.brand}</p>
      <p className="text-gray-700 mb-2">${product.price}</p>

      <FavoriteButton slug={product.slug} />

      <div className="mt-3">
        <Link
          href={`/product/${product.slug}`}
          className="text-blue-600 underline text-sm"
        >
          Ver detalles
        </Link>
      </div>
    </div>
  );
}
