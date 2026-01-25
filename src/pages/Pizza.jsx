import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { formatNumber } from "../utils/format";
import { useCart } from "../context/CartContext";

const Pizza = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [pizza, setPizza] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getPizza = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/pizzas/${id}`);
        const data = await res.json();
        setPizza(data);
      } catch (error) {
        console.error("Error al obtener la pizza", error);
      } finally {
        setLoading(false);
      }
    };

    getPizza();
  }, [id]);

  if (loading) return <p className="text-center mt-5">Cargando pizza 🍕...</p>;

  if (!pizza) return <p className="text-center mt-5">Pizza no encontrada</p>;

  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col-md-6">
          <img
            src={pizza.img}
            alt={pizza.name}
            className="img-fluid rounded"
          />
        </div>

        <div className="col-md-6">
          <h2 className="text-capitalize">{pizza.name}</h2>
          <p>{pizza.desc}</p>

          <h6>Ingredientes:</h6>
          <ul>
            {pizza.ingredients.map((ing, index) => (
              <li key={index}>🍕 {ing}</li>
            ))}
          </ul>

          <h4 className="mt-3">
            Precio: ${formatNumber(pizza.price)}
          </h4>

          <button
            className="btn btn-dark mt-3"
            onClick={() => addToCart(pizza)}
          >
            Añadir al carrito 🛒
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pizza;

