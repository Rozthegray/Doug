import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Home({ addToCart }) {
  const hotProducts = products.slice(0, 2); // pick 2 hot products

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Welcome to My Store</h1>
      <p className="mb-6 text-gray-700">
        We sell high-quality handmade skincare products that keep you fresh, 
        confident, and naturally glowing.
      </p>
      <h2 className="text-2xl font-semibold mb-4">🔥 Hot Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {hotProducts.map((p) => (
          <ProductCard key={p.id} product={p} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}
