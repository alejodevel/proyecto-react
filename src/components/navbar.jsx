import { Link } from "react-router-dom";
import { formatNumber } from "../utils/format";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";

const Navbar = () => {
  const { total } = useCart();
  const { token, logout } = useUser();

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <Link to="/" className="navbar-brand">
        🍕 Pizzería Mamma Mía
      </Link>

      <div className="d-flex gap-3 align-items-center">
        {!token ? (
          <>
            <Link to="/login" className="btn btn-outline-light">
              🔐 Login
            </Link>
            <Link to="/register" className="btn btn-outline-light">
              📝 Register
            </Link>
          </>
        ) : (
          <>
            <Link to="/profile" className="btn btn-outline-light">
              👤 Profile
            </Link>
            <button className="btn btn-outline-light" onClick={logout}>
              🔓 Logout
            </button>
          </>
        )}

        <Link to="/cart" className="btn btn-success">
          🛒 Total: ${formatNumber(total)}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
