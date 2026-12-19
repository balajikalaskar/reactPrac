import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";
import LoginModal from "./components/LoginModal";

const App =  () => {
  const [products, setProducts ] = useState([]);
  
  const getProducts = async ()=>{
    const response = await fetch ('https://fakestoreapi.com/products')
 
  const data = await response.json();

  setProducts(data);
  console.log(data);

  }

 useEffect(() => {
   getProducts ();
 }, [])
 
const [isLoggedin, setIsLoggedin] = useState(false)
  return (
    <div>
      <button className="text-right m-[2vw] p-[0.5vw] flex justify-self-end cursor-pointer border rounded-xl " isLoggedin={isLoggedin, setIsLoggedin}></button> 
      <div className=" flex justify-center" >

        <ProductCard className="flex" products={products}/>
    </div>
    </div>
  )
}
export default App