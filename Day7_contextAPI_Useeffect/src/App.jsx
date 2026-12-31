import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import CartScreen from "./pages/CartScreen";

const App = () => {
  const [products, setProducts] = useState([]);

  const [toggle, setToggle] = useState(true);

  const [cartProducts, setCartProducts] = useState([])

  console.log(toggle)

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    try {
      const products = await axios.get("https://fakestoreapi.com/products");

      setProducts(products.data);
      console.log(products.data);
    } catch (err) {
      console.log("error in api", err);
    }
  };
  console.log(cartProducts)

  return (
    <div>
      <Navbar setToggle={setToggle} />

      {toggle ? (
        <div className="flex flex-wrap gap-8 justify-center p-8 bg-zinc-950">
          {products.map((product) => (
            <ProductCard product={product} key={product.id}  setCartProducts={setCartProducts} />
          ))}
        </div>
      ) : (
        <CartScreen  cartProducts={cartProducts} setCartProducts={setCartProducts} products={products} />
      )}
    </div>
  );
};

export default App;
