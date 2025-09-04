import Cart from "../components/Cart";
import CheckoutForm from "../components/CheckoutForm";

export default function CartPage({ cart, removeFromCart, onPlaceOrder }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      <Cart cart={cart} removeFromCart={removeFromCart} />
      {cart.length > 0 && (
        <CheckoutForm total={total} onPlaceOrder={onPlaceOrder} />
      )}
    </div>
  );
}
