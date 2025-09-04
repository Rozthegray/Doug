import { useState } from "react";

export default function CheckoutForm({ total, onPlaceOrder }) {
  const [location, setLocation] = useState("");
  const [payment, setPayment] = useState("card");

  const handleSubmit = (e) => {
    e.preventDefault();
    onPlaceOrder({ location, payment });
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded-lg shadow-md mt-4">
      <h2 className="text-xl font-bold mb-2">Checkout</h2>

      <label className="block mb-2">
        Delivery Location:
        <input 
          type="text" 
          value={location} 
          onChange={(e) => setLocation(e.target.value)}
          required
          className="w-full p-2 border rounded mt-1"
        />
      </label>

      <label className="block mb-2">
        Payment Method:
        <select 
          value={payment} 
          onChange={(e) => setPayment(e.target.value)}
          className="w-full p-2 border rounded mt-1"
        >
          <option value="card">Credit/Debit Card</option>
          <option value="transfer">Bank Transfer</option>
          <option value="delivery">Pay on Delivery</option>
        </select>
      </label>

      <p className="font-semibold mb-2">Total: ${total}</p>

      <button 
        type="submit" 
        className="px-4 py-2 bg-green-600 text-white rounded-lg"
      >
        Place Order
      </button>
    </form>
  );
}
