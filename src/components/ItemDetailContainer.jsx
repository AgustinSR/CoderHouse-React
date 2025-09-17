import { use, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemDetail from "../components/ItemDetail";
import productosData from "../data/productos.json";



function ItemDetailContainer() {
  const [producto, setProducto] = useState(null);
  const { itemId } = useParams();

  useEffect(() => {
    const fetchData = new Promise((resolve) => {
      setTimeout(() => {
        resolve(productosData.find((p) => p.id === itemId));
      }, 500);
    });

    fetchData.then((res) => setProducto(res));
  }, [itemId]);

  return producto ? <ItemDetail producto={producto} /> : <p>Cargando...</p>;
}

export default ItemDetailContainer
