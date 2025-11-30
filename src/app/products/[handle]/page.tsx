import { getProduct } from "@/lib/shopify";
import AddToCart from "@/components/AddToCart";
import Image from "next/image";
import { notFound } from "next/navigation";

export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
    const { handle } = await params;
    const product = await getProduct(handle);

    // If the product doesn't exist in Shopify, show a 404
    if (!product?.id) {
        return notFound();
    }

    const image = product.images.edges[0]?.node;

    return (
        <div className="min-h-screen bg-white text-black p-10">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Left Side: Image */}
                <div className="relative w-full aspect-square bg-gray-100 rounded-lg overflow-hidden">
                    {image && (
                        <Image
                            src={image.url}
                            alt={image.altText || product.title}
                            fill
                            className="object-cover object-center"
                            priority
                        />
                    )}
                </div>

                {/* Right Side: Product Details */}
                <div className="flex flex-col gap-6">
                    <h1 className="text-5xl font-bold tracking-tight">{product.title}</h1>
                    <p className="text-2xl text-gray-600">${product.priceRange.minVariantPrice.amount}</p>

                    <div className="prose prose-lg text-gray-500 leading-relaxed">
                        {product.description}
                    </div>

                    {/* We grab the first variant ID (since we don't have size/color selectors yet) */}
                    <AddToCart product={{
                        id: product.variants.edges[0].node.id,
                        title: product.title,
                        price: product.priceRange.minVariantPrice.amount,
                        image: product.images.edges[0]?.node.url,
                    }} />
                </div>

            </div>
        </div>
    );
}
