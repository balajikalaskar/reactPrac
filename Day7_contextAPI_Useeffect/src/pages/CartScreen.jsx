import React from "react";
import CartProductCard from "../components/CartProductCard";

const CartScreen = ({ cartProducts, setCartProducts }) => {
  
  const removeProduct = (id)=>{

    const product = cartProducts.filter ((product)=> product.id != id);

    setCartProducts(product);
  }

  return (
    <div className="min-h-screen bg-zinc-950 px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
            Shopping Cart
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Review your items before checkout
          </p>
        </div>

        {/* Cart Layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

          {/* Cart Products */}
          <div className="space-y-4 lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                Cart Items
              </h2>

              <span className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-300">
                {cartProducts.length} Items
              </span>
            </div>

            {cartProducts.length > 0 ? (
              cartProducts.map((product) => (
                <CartProductCard
                  key={product.id}
                  cartProducts={cartProducts}
                  product={product}
                  removeProduct={removeProduct}
                />
              ))
            ) : (
              <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-10 text-center">
                <p className="text-zinc-400">
                  Your cart is empty.
                </p>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
            <h2 className="mb-6 text-xl font-semibold">
              Order Summary
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span>
                <span className="text-white">
                  $109.95
                </span>
              </div>

              <div className="flex justify-between text-zinc-400">
                <span>Shipping</span>
                <span className="text-emerald-400">
                  Free
                </span>
              </div>

              <div className="flex justify-between text-zinc-400">
                <span>Tax</span>
                <span className="text-white">
                  $0.00
                </span>
              </div>
            </div>

            <div className="my-6 border-t border-zinc-800" />

            <div className="flex items-center justify-between">
              <span className="font-medium">
                Total
              </span>

              <span className="text-2xl font-bold text-indigo-400">
                $109.95
              </span>
            </div>

            <button
              type="button"
              className="mt-6 w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              Proceed to Checkout
            </button>

            <p className="mt-4 text-center text-xs text-zinc-500">
              Secure and easy checkout
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartScreen;