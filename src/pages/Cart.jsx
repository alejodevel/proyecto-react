import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useUser } from "../context/UserContext";
import { formatNumber } from "../utils/format";

const Cart = () => {
  const { cart, addToCart, decreaseQuantity, total } = useContext(CartContext);
  const { token } = useUser();

  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCheckout = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("http://localhost:5000/api/checkouts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ cart }),
      });

      if (!res.ok) {
        throw new Error("Error en la compra");
      }

      setSuccess(true);
    } catch (err) {
      console.error(err);
      setError("No se pudo completar la compra");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <h3>🛒 Detalle del pedido</h3>

      {cart.length === 0 ? (
        <p>No hay productos en el carrito</p>
      ) : (
        <>
          {cart.map((pizza) => (
            <div
              key={pizza.id}
              className="d-flex justify-content-between align-items-center mb-3"
            >
              <img src={pizza.img} alt={pizza.name} width="80" />

              <span className="text-capitalize">{pizza.name}</span>

              <span>${formatNumber(pizza.price)}</span>

              <div>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => decreaseQuantity(pizza.id)}
                >
                  -
                </button>

                <span className="mx-2">{pizza.count}</span>

                <button
                  className="btn btn-sm btn-outline-success"
                  onClick={() => addToCart(pizza)}
                >
                  +
                </button>
              </div>
            </div>
          ))}

          <hr />

          <h4>Total: ${formatNumber(total)}</h4>

          <button
            className="btn btn-dark mt-2"
            disabled={!token || loading}
            onClick={handleCheckout}
          >
            {!token
              ? "Inicia sesión para pagar"
              : loading
              ? "Procesando..."
              : "Pagar"}
          </button>

          {success && (
            <p className="text-success mt-2">
              Compra realizada con éxito 🎉
            </p>
          )}

          {error && <p className="text-danger mt-2">{error}</p>}
        </>
      )}
    </div>
  );
};

export default Cart;

