import { Star } from "lucide-react";
const ProductCard = ({products}) => {
 return (
  <div className="flex flex-wrap justify-center">
    {

        products.map((product)=>(
            <div className="w-[15vw] h-[50vh] p-[1.1vw] m-[1vw] rounded-xl border border-gray-700">
                <div className="w-fit">
                <img src={product.image} alt=""  className="flex h-56 w-full items-center justify-center overflow-hidden rounded-t-xl bg-white p-4"/>
                </div>

                <h2>{product.title.slice(0,23)} </h2>

                <br />

                {/* <h4>{product.description.slice(0,40)} </h4> */}

                <div className="flex gap-1.5 flex-col">
                    <h4>Rs.{product.price} </h4>

                    <div className="flex gap-2">
                        <h4>{product.rating.rate} </h4>
                        <Star className="w-[1vw] fill-yellow-400"/>
                    <h4>{product.rating.count} </h4>
                    </div>
                </div>

                <div className="flex justify-evenly p-[1vh]  ">
                    <button className="border border-bs-blue-950 p-[0.7vh] rounded-xl bg-green-500 text-white cursor-pointer">Buy now</button>
                    <button className="border border-bs-blue-950 p-[0.7vh] rounded-xl  cursor-pointer">Add to cart </button>
                </div>

            </div>
        ))

    }
  </div>
);

}
export default ProductCard