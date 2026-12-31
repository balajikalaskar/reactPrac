const ProductCard = ({product, setCartProducts}) => {
  return (
    <div className=" group w-full max-w-[280px] overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-3 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/50">

      {/* Image */}
      <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-xl bg-zinc-800 p-5">
        <img
          src={product.image}
          alt="Fjallraven Backpack"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />

        <span className="absolute left-2 top-2 rounded-full border border-zinc-700 bg-zinc-900/90 px-2 py-1 text-[10px] text-zinc-300">
          {product.category}
        </span>
      </div>

      {/* Details */}
      <div className="space-y-3 px-1 pt-4">

        <h2 className="line-clamp-2 text-sm font-semibold leading-5 text-zinc-100">
          {product.title}
        </h2>

        {/* Rating */}
        <div className="flex items-center gap-1.5 text-xs">
          <span className="text-amber-400">★</span>
          <span className="font-medium">3.9</span>
          <span className="text-zinc-500">(120 reviews)</span>
        </div>

        {/* Description */}
        <p className="line-clamp-2 text-xs leading-5 text-zinc-400">
          {product.description.slice(0,20)}
        </p>

        {/* Price */}
        <div className="flex items-center justify-between border-t border-zinc-800 pt-3">
          <div>
            <p className="text-[10px] text-zinc-500">Price</p>
            <p className="text-lg font-bold">$ {product.price} </p>
          </div>

          <button
            type="button"
            className="rounded-lg bg-violet-600 px-3 py-2 text-xs font-semibold transition-colors hover:bg-violet-500 cursor-pointer" onClick={()=> setCartProducts((prev)=> [...prev, product])}
          >
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductCard;
