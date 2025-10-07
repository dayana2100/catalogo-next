import { initialData } from "@/seed/electronics_data";

interface Props {
  params: {
    slug: string;
  };
}

export default function ProductPage({ params }: Props) {
  const product = initialData.products.find((p) => p.slug === params.slug);

  if (!product) {
    return <h1 className="text-center text-red-500 mt-10">Producto no encontrado</h1>;
  }

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
      <p className="text-gray-600 mb-2">Marca: {product.brand}</p>
      <p className="text-gray-700 mb-2">Precio: ${product.price}</p>
      <p className="text-gray-500 mb-2">Stock disponible: {product.inStock}</p>
      <p className="text-gray-500 mb-4">{product.description}</p>

      <div className="flex gap-2 flex-wrap">
        {product.images.map((img) => (
          <img
            key={img}
            src={`/${img}`}
            alt={product.title}
            className="w-40 h-40 object-cover border rounded-lg"
          />
        ))}
      </div>
    </main>
  );
}
