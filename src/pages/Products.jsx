import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

function Products() {

  const [products, setProducts] = useState([]);

  useEffect(() => {

    axios.get("https://fakestoreapi.com/products")
      .then(res => {
        setProducts(res.data)
      })

  }, [])

  return (

    <div>
      <h1>Products</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "20px" }}>

        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}

      </div>

    </div>

  )
}

export default Products
