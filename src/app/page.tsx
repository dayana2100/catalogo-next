import { Product } from "@/interfaces/product";
import { initialData } from "@/seed/electronics_data";

export default function HomePage() {
  const products: Product[] = initialData.products;

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Catálogo de Electrónica</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.slug}
            className="border rounded-lg shadow p-4 hover:shadow-lg transition"
          >
            <h2 className="text-lg font-semibold mb-2">{product.title}</h2>
            <p className="text-gray-600 mb-2">Marca: {product.brand}</p>
            <p className="text-gray-700 mb-2">${product.price}</p>
            <p className="text-sm text-gray-500">{product.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
