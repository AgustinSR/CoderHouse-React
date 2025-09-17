import { Link } from "react-router-dom";

function Item({ producto }) {
  return (
    <div className="item-card">
      <h3>{producto.name}</h3>
      <Link to={`/item/${producto.id}`}>Ver Detalles</Link>
    </div>
  );
}

export default Item;