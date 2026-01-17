import { formatNumber } from "../utils/format";

const CardPizza = ({ id, name, price, ingredients, img, desc, onAdd }) => {
  return (
    <div className="card h-100 shadow-sm">
      <img src={img} className="card-img-top" alt={name} />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-capitalize">{name}</h5>

        <p className="card-text small text-muted">
          {desc}
        </p>

        <hr />

        <p className="fw-bold mb-1">Ingredientes:</p>
        <ul className="list-unstyled small mb-3">
          {ingredients.map((ingredient, index) => (
            <li key={index}>🍕 {ingredient}</li>
          ))}
        </ul>

        <h5 className="mt-auto fw-bold">
          Precio: ${formatNumber(price)}
        </h5>

        <div className="d-flex justify-content-between mt-3">
          <button className="btn btn-outline-dark btn-sm">
            Ver más 👀
          </button>

          <button
            className="btn btn-dark btn-sm"
            onClick={onAdd}
          >
            Añadir 🛒
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardPizza;

