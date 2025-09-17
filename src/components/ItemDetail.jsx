function ItemDetail({ producto }) {
  return (
    <div>
      <h2>{producto.name}</h2>
      <p>{producto.description}</p>
      <p>Precio: ${producto.price}</p>
      <button>Agregar al carrito</button>
    </div>
  );
}

export default ItemDetail;