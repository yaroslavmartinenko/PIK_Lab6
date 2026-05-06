import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { GENRE_COLORS } from "../data/games";

const StarIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const CartPlusIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    <line x1="12" y1="11" x2="12" y2="17" />
    <line x1="9" y1="14" x2="15" y2="14" />
  </svg>
);

const CheckIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function GameCard({ game }) {
  const { addToCart, isInCart } = useCart();
  const [added, setAdded] = useState(false);
  const colors = GENRE_COLORS[game.genre] || { bg: "#00f5ff20", border: "#00f5ff60", text: "#00f5ff" };

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(game);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const inCart = isInCart(game.id);

  return (
    <div className="cyber-card group flex flex-col overflow-hidden">
      {/* Image */}
      <Link to={`/game/${game.id}`} className="block overflow-hidden relative">
        <img
          src={game.thumbnail}
          alt={game.title}
          className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d1a] via-transparent to-transparent opacity-60" />
        <div className="absolute inset-0 bg-[#00f5ff05] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {/* Genre badge */}
        <span
          className="absolute top-3 left-3 genre-badge"
          style={{
            background: colors.bg,
            border: `1px solid ${colors.border}`,
            color: colors.text,
          }}
        >
          {game.genre}
        </span>
        {/* Rating */}
        <span className="absolute top-3 right-3 flex items-center gap-1 text-[#f5c518] bg-[#0a0a0f]/80 px-2 py-1 rounded text-xs font-semibold font-cyber">
          <StarIcon />
          {game.rating}
        </span>
      </Link>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1 gap-3">
        <Link to={`/game/${game.id}`}>
          <h3 className="font-cyber text-sm font-semibold text-white group-hover:text-[#00f5ff] transition-colors leading-snug line-clamp-1">
            {game.title}
          </h3>
        </Link>
        <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 flex-1">
          {game.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {game.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[10px] text-gray-500 border border-[#1a1a2e] px-2 py-0.5 rounded font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-[#1a1a2e]">
          <span className="font-cyber font-bold text-lg text-white">
            ${game.price.toFixed(2)}
          </span>
          <button
            onClick={handleAdd}
            className={`btn-cyber flex items-center gap-1.5 text-xs px-3 py-2 transition-all duration-300 ${
              added || inCart
                ? "bg-[#10b98120] border border-[#10b98160] text-[#10b981]"
                : "btn-neon"
            }`}
          >
            {added ? (
              <>
                <CheckIcon />
                Added!
              </>
            ) : inCart ? (
              <>
                <CheckIcon />
                In Cart
              </>
            ) : (
              <>
                <CartPlusIcon />
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
