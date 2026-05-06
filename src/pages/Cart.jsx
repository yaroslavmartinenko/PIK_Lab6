import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const TrashIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

function CartItem({ item, onRemove, onIncrease, onDecrease }) {
  return (
    <div className="cyber-card p-4 flex flex-col sm:flex-row sm:items-center gap-4 animate-[fadeInUp_0.4s_ease-out_forwards]">
      {/* Image */}
      <Link to={`/game/${item.id}`} className="shrink-0">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-full sm:w-28 h-16 object-cover rounded-lg border border-[#1a1a2e]"
        />
      </Link>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <Link to={`/game/${item.id}`}>
          <h3 className="font-cyber text-sm font-semibold text-white hover:text-[#00f5ff] transition-colors truncate">
            {item.title}
          </h3>
        </Link>
        <p className="text-gray-600 text-xs mt-1">{item.genre}</p>
        <p className="text-[#00f5ff] font-cyber font-bold text-sm mt-1">
          ${item.price.toFixed(2)}
        </p>
      </div>

      {/* Quantity controls */}
      <div className="flex items-center gap-3">
        <div className="flex items-center border border-[#1a1a2e] rounded-lg overflow-hidden">
          <button
            onClick={onDecrease}
            className="px-3 py-2 text-gray-400 hover:text-[#ff0080] hover:bg-[#ff008015] transition-colors text-sm font-bold"
          >
            −
          </button>
          <span className="px-4 py-2 font-cyber text-sm font-bold text-white border-x border-[#1a1a2e] min-w-[3rem] text-center">
            {item.quantity}
          </span>
          <button
            onClick={onIncrease}
            className="px-3 py-2 text-gray-400 hover:text-[#00f5ff] hover:bg-[#00f5ff15] transition-colors text-sm font-bold"
          >
            +
          </button>
        </div>

        {/* Subtotal */}
        <span className="font-cyber text-sm font-bold text-white w-20 text-right">
          ${(item.price * item.quantity).toFixed(2)}
        </span>

        {/* Remove */}
        <button
          onClick={onRemove}
          className="text-gray-600 hover:text-[#ff0080] transition-colors p-2 rounded-lg hover:bg-[#ff008015]"
          title="Remove"
        >
          <TrashIcon />
        </button>
      </div>
    </div>
  );
}

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice } = useCart();
  const [checkedOut, setCheckedOut] = useState(false);

  const handleCheckout = () => {
    setCheckedOut(true);
    clearCart();
  };

  if (checkedOut) {
    return (
      <div className="page-container flex items-center justify-center">
        <div className="text-center animate-[fadeInUp_0.5s_ease-out_forwards]">
          <div className="w-24 h-24 rounded-full bg-[#10b98120] border-2 border-[#10b981] flex items-center justify-center mx-auto mb-6 text-4xl">
            ✓
          </div>
          <h2 className="font-cyber text-3xl font-bold text-white mb-3">Order Placed!</h2>
          <p className="text-gray-400 max-w-sm mx-auto mb-8">
            Дякуємо за покупку! Ваші ігри вже в процесі активації. Перевірте ваш email.
          </p>
          <Link to="/catalog" className="btn-cyber btn-solid px-8 py-3 text-sm">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="page-container flex items-center justify-center">
        <div className="text-center">
          <div className="text-7xl mb-6 animate-[float_3s_ease-in-out_infinite]">🛒</div>
          <h2 className="font-cyber text-2xl font-bold text-white mb-3">Your Cart is Empty</h2>
          <p className="text-gray-500 mb-8">Add some games to get started.</p>
          <Link to="/catalog" className="btn-cyber btn-solid px-8 py-3 text-sm">
            Browse Catalog
          </Link>
        </div>
      </div>
    );
  }

  const discount = totalPrice >= 100 ? totalPrice * 0.1 : 0;
  const finalPrice = totalPrice - discount;

  return (
    <div className="page-container">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-[#00f5ff] font-cyber text-xs tracking-widest uppercase mb-2">
              Your Selection
            </p>
            <h1 className="font-cyber text-3xl font-bold text-white">
              Shopping Cart
              <span className="text-gray-600 text-lg ml-3">({totalItems} item{totalItems !== 1 ? "s" : ""})</span>
            </h1>
          </div>
          <button
            onClick={clearCart}
            className="btn-cyber btn-danger text-xs px-4 py-2 hidden sm:flex items-center gap-2"
          >
            <TrashIcon />
            Clear All
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onRemove={() => removeFromCart(item.id)}
                onIncrease={() => updateQuantity(item.id, 1)}
                onDecrease={() => updateQuantity(item.id, -1)}
              />
            ))}

            <button
              onClick={clearCart}
              className="btn-cyber btn-danger text-xs px-4 py-2 flex sm:hidden items-center gap-2 mt-2"
            >
              <TrashIcon /> Clear All
            </button>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="cyber-card p-6 sticky top-24 space-y-5">
              <h2 className="font-cyber text-sm font-bold tracking-widest text-gray-400 uppercase">
                Order Summary
              </h2>

              <div className="space-y-3">
                <div className="flex justify-between text-sm text-gray-400">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-[#10b981]">Discount (10% off $100+)</span>
                    <span className="text-[#10b981]">−${discount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between text-sm text-gray-500">
                  <span>Platform fee</span>
                  <span className="text-[#10b981]">Free</span>
                </div>
              </div>

              <div className="border-t border-[#1a1a2e] pt-4">
                <div className="flex justify-between items-center">
                  <span className="font-cyber text-sm font-bold text-gray-300 uppercase tracking-wider">Total</span>
                  <span className="font-cyber text-2xl font-black text-[#00f5ff]">
                    ${finalPrice.toFixed(2)}
                  </span>
                </div>
                {discount > 0 && (
                  <p className="text-[#10b981] text-xs mt-1 text-right">
                    You save ${discount.toFixed(2)}!
                  </p>
                )}
              </div>

              {/* Promo hint */}
              {totalPrice < 100 && (
                <div className="bg-[#00f5ff08] border border-[#00f5ff20] rounded-lg px-4 py-3 text-xs text-[#00f5ff]">
                  Add ${(100 - totalPrice).toFixed(2)} more to unlock 10% discount!
                </div>
              )}

              <button
                onClick={handleCheckout}
                className="btn-cyber btn-solid w-full py-3.5 text-sm"
              >
                Checkout — ${finalPrice.toFixed(2)}
              </button>

              <Link
                to="/catalog"
                className="btn-cyber btn-neon w-full py-3 text-xs flex items-center justify-center"
              >
                ← Continue Shopping
              </Link>

              {/* Secure badge */}
              <div className="flex items-center justify-center gap-2 text-gray-700 text-xs pt-2">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                Secure & Encrypted Checkout
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
