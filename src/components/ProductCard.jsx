export default function ProductCard({ product, addToCart }) {
  return (
    <div className="p-4 border rounded-lg shadow-md flex flex-col items-center">
      <img src={product.image} alt={product.name} className="w-32 h-32 object-cover mb-2" />
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-gray-600">${product.price}</p>
      <button 
        onClick={() => addToCart(product)} 
        className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg"
      >
        Add to Cart
      </button>
    </div>
  );
}
