import { useState } from "react";
import { pizzaCart } from "../data/pizzas";
import { formatNumber } from "../utils/format";

const Cart = () => {
  const [cart, setCart] = useState(pizzaCart);

  const increase = (id) => {
    setCart(
      cart.map((pizza) =>
        pizza.id === id
          ? { ...pizza, count: pizza.count + 1 }
          : pizza
      )
    );
  };

  const decrease = (id) => {
    setCart(
      cart
        .map((pizza) =>
          pizza.id === id
            ? { ...pizza, count: pizza.count - 1 }
            : pizza
        )
        .filter((pizza) => pizza.count > 0)
    );
  };

  const total = cart.reduce(
    (acc, pizza) => acc + pizza.price * pizza.count,
    0
  );

  return (
    <div className="container mt-4">
      <h3>🛒 Detalle del pedido</h3>

      {cart.map((pizza) => (
        <div
          key={pizza.id}
          className="d-flex justify-content-between align-items-center mb-3"
        >
          <img src={pizza.img} alt={pizza.name} width="80" />
          <span className="text-capitalize">{pizza.name}</span>
          <span>{formatNumber(pizza.price)}</span>

          <div>
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => decrease(pizza.id)}
            >
              -
            </button>

            <span className="mx-2">{pizza.count}</span>

            <button
              className="btn btn-sm btn-outline-success"
              onClick={() => increase(pizza.id)}
            >
              +
            </button>
          </div>
        </div>
      ))}

      <hr />
      <h4>Total: {formatNumber(total)}</h4>
      <button className="btn btn-dark mt-2">Pagar</button>
    </div>
  );
};

export default Cart;
