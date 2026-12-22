import { useState, useEffect } from "react";
import Product from "./Product"; // adjust path if needed

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const resp = await fetch("https://dummyjson.com/products");
      if (!resp.ok) {
        throw new Error("Product not able to fetch ");
      }
      const data = await resp.json();
      console.log(data.products);
      setProducts(data.products);
    };
    fetchProducts();
  }, []);

  return (
    <>
      <h1>Total {products.length} product found</h1>
      <div className="grid grid-cols-1 gap-6 p-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((item) => (
          <Product key={item.id} {...item} />
        ))}
      </div>
    </>
  );
};

export default ProductList;