import { getProductsInCollection } from "@/lib/shopify";
import Image from "next/image";
import Link from "next/link";

export default async function Home() {
  // We fetch data directly in the component (Server Component magic!)
  const products = await getProductsInCollection();

  return (
    <main className="min-h-screen p-10 bg-white text-black">
      <h1 className="text-4xl font-bold mb-8 text-center">Lumina Lighting</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {products.map((item: any) => {
          const product = item.node;
          return (
            <Link
              key={product.id}
              href={`/products/${product.handle}`}
              className="group border border-gray-200 rounded-lg p-4 block hover:shadow-lg transition-shadow"
            >
              <div className="relative w-full h-64 mb-4 bg-gray-100 overflow-hidden rounded-md">
                <Image
                  src={product.images.edges[0].node.url}
                  alt={product.images.edges[0].node.altText || "Product Image"}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-lg font-medium">{product.title}</h3>
              <p className="mt-1 text-gray-500">${product.priceRange.minVariantPrice.amount}</p>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
