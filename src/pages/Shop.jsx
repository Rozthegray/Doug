import ProductList from "../components/ProductList";
import products from "../data/products";

export default function Shop({ addToCart }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Shop Products</h1>
      <ProductList products={products} addToCart={addToCart} />
    </div>
  );
}
