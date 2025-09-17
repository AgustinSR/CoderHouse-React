import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import ItemList from "./ItemList"
import productosData from "../data/productos.json"



function ItemListContainer() {
  const [productos, setProductos] = useState([])
  const {categoryId} = useParams()

  useEffect(() => {
    const fetchData = new Promise((resolve) => {
      setTimeout(() => {
        resolve(
          categoryId 
          ? productosData.filter((p) => p.category === categoryId)
          : productosData
        );
  }, 500);
});


fetchData.then((res) => setProductos(res));

}, [categoryId]);


  return (
    <div>
      <h2>{categoryId ? `Categoria: ${categoryId}` : "Todos los productos"}</h2>
      <ItemList productos={productos} />
    </div>
  );
}

export default ItemListContainer
