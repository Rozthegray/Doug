import { Link } from "react-router-dom";

export default function Navbar({ cartCount }) {
  return (
    <nav className="flex justify-between items-center bg-blue-600 text-white px-6 py-3">
      <Link to="/" className="text-xl font-bold">My Store</Link>
      <div className="flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
      </div>
    </nav>
  );
}
