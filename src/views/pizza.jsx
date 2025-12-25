import { useEffect, useState } from "react";
import { formatNumber } from "../utils/format";

const Pizza = () => {
  const [pizza, setPizza] = useState(null);

  useEffect(() => {
    const getPizza = async () => {
      const res = await fetch("http://localhost:5000/api/pizzas/p001");
      const data = await res.json();
      setPizza(data);
    };

    getPizza();
  }, []);

  if (!pizza) return null;

  return (
    <div className="container my-5">
      <div className="row">
        <div className="col-md-6">
          <img src={pizza.img} alt={pizza.name} className="img-fluid" />
        </div>

        <div className="col-md-6">
          <h2 className="text-capitalize">{pizza.name}</h2>
          <p>{pizza.desc}</p>

          <p className="fw-bold">Ingredientes:</p>
          <ul>
            {pizza.ingredients.map((ing, i) => (
              <li key={i}>🍕 {ing}</li>
            ))}
          </ul>

          <h4 className="fw-bold mt-3">
            Precio: ${formatNumber(pizza.price)}
          </h4>

          <button className="btn btn-dark mt-3">
            Añadir 🛒
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pizza;
