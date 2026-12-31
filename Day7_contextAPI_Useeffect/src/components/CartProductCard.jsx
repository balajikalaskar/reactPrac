const CartProductCard = ({ product, removeProduct}) => {
  return (
    <div className="flex w-full max-w-xl items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-white">

      {/* Product Image */}
      <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-lg bg-white p-2">
        <img
          src={product.image}
          alt="Backpack"
          className="h-full w-full object-contain"
        />
      </div>

      {/* Product Details */}
      <div className="min-w-0 flex-1">
        <p className="text-xs text-indigo-400">
          {product.category}
        </p>

        <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-zinc-100">
          {product.title}
        </h3>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="text-lg font-bold text-white">
            ${product.price}
          </span>

          <button
            type="button"
            className="rounded-lg bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/20"
            onClick={()=> removeProduct(product.id)}
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartProductCard;