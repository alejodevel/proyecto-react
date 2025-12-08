const CardPizza = ({ name, price, ingredients, img }) => {
  return (
    <div className="card shadow-sm">
      <img src={img} className="card-img-top" alt={name} />

      <div className="card-body">
        <h4 className="card-title">{name}</h4>

        <p className="mt-3 fw-bold">Ingredientes:</p>
        <ul className="list-unstyled">
          {ingredients.map((item, i) => (
            <li key={i}>🍕 {item}</li>
          ))}
        </ul>

        <h5 className="mt-3 fw-bold">Precio: ${price.toLocaleString("es-CL")}</h5>

        <div className="d-flex justify-content-between mt-3">
          <button className="btn btn-outline-dark">Ver Más 👀</button>
          <button className="btn btn-dark">Añadir 🛒</button>
        </div>
      </div>
    </div>
  );
};

export default CardPizza;
