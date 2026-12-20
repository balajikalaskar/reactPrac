import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";

const App =  () => {
  const [products, setProducts ] = useState([]);
  
  const getProducts = async ()=>{
    const response = await fetch ('https://fakestoreapi.com/products')
 
  const data = await response.json();

  setProducts(data);
  console.log(data);

  }

  const deleteProduct = (id)=>{

    const updatedProducts = products.filter((products)=> products.id !== id);

    setProducts(updatedProducts);

  }



 useEffect(() => {
   getProducts ();
 }, [])
 

  return (
    <div>
      {/* <button className="text-right m-[2vw] p-[0.5vw] flex justify-self-end cursor-pointer border rounded-xl " isLoggedin={isLoggedin, setIsLoggedin}></button>  */}
      <div className=" flex justify-center" >

        <ProductCard className="flex" products={products} setProducts={setProducts} deleteProduct={deleteProduct} />
    </div>
    </div>
  )
}
export default App