import { useCart } from "../context/CartContext";
import { formatNumber } from "../utils/format";

const Cart = () => {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    total,
  } = useCart();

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
                  onClick={() => increaseQuantity(pizza.id)}
                >
                  +
                </button>
              </div>
            </div>
          ))}

          <hr />

          <h4>Total: ${formatNumber(total)}</h4>

          <button className="btn btn-dark mt-2">Pagar</button>
        </>
      )}
    </div>
  );
};

export default Cart;



