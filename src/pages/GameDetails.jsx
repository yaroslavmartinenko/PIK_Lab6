import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { GAMES_DATA, GENRE_COLORS } from "../data/games";
import { useCart } from "../context/CartContext";
import GameCard from "../components/GameCard";

const StarFull = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#f5c518">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const StarHalf = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <defs>
      <linearGradient id="half">
        <stop offset="50%" stopColor="#f5c518" />
        <stop offset="50%" stopColor="#374151" />
      </linearGradient>
    </defs>
    <path fill="url(#half)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const StarEmpty = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#374151">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

function StarRating({ rating }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) stars.push(<StarFull key={i} />);
    else if (rating >= i - 0.5) stars.push(<StarHalf key={i} />);
    else stars.push(<StarEmpty key={i} />);
  }
  return <div className="flex items-center gap-0.5">{stars}</div>;
}

const TagIcon = (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
    <line x1="7" y1="7" x2="7.01" y2="7" />
  </svg>
);

export default function GameDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const game = GAMES_DATA.find((g) => g.id === Number(id));
  const related = GAMES_DATA.filter((g) => g.id !== game?.id && g.genre === game?.genre).slice(0, 3);
  const colors = game ? GENRE_COLORS[game.genre] || { bg: "#00f5ff20", border: "#00f5ff60", text: "#00f5ff" } : {};

  useEffect(() => {
    if (game) {
      document.title = `${game.title} — NEBULA GAMES`;
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [game]);

  if (!game) {
    return (
      <div className="page-container flex items-center justify-center">
        <div className="text-center">
          <div className="text-7xl mb-6">🕹️</div>
          <h2 className="font-cyber text-2xl text-white mb-3">Game Not Found</h2>
          <p className="text-gray-500 mb-8">This game doesn't exist in our universe.</p>
          <Link to="/catalog" className="btn-cyber btn-solid px-8 py-3 text-sm">
            Back to Catalog
          </Link>
        </div>
      </div>
    );
  }

  const inCart = isInCart(game.id);

  const handleAdd = () => {
    addToCart(game);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="page-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 hover:text-[#00f5ff] transition-colors mb-8 text-sm font-medium"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left: image */}
          <div className="lg:col-span-3">
            <div className="relative rounded-xl overflow-hidden border border-[#1a1a2e] group">
              {!imgError ? (
                <img
                  src={game.image}
                  alt={game.title}
                  onError={() => setImgError(true)}
                  className="w-full aspect-video object-cover"
                />
              ) : (
                <div
                  className="w-full aspect-video flex items-center justify-center text-6xl"
                  style={{ background: `linear-gradient(135deg, ${colors.bg}, #0d0d1a)` }}
                >
                  🎮
                </div>
              )}
              {/* Scan line effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            </div>

            {/* Tags */}
            <div className="mt-5 flex flex-wrap gap-2">
              {game.tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1.5 text-xs text-gray-400 border border-[#1a1a2e] px-3 py-1.5 rounded-lg bg-[#0d0d1a]"
                >
                  {TagIcon}
                  {tag}
                </span>
              ))}
            </div>

            {/* Description */}
            <div className="mt-8">
              <h2 className="font-cyber text-sm font-bold text-gray-400 tracking-widest uppercase mb-4 flex items-center gap-2">
                <span className="w-4 h-px bg-[#00f5ff]" />
                About the Game
              </h2>
              <p className="text-gray-300 leading-relaxed text-[15px]">{game.description}</p>
            </div>
          </div>

          {/* Right: info + purchase */}
          <div className="lg:col-span-2 space-y-6">
            <div className="cyber-card p-6 space-y-5">
              {/* Genre badge */}
              <span
                className="genre-badge"
                style={{ background: colors.bg, border: `1px solid ${colors.border}`, color: colors.text }}
              >
                {game.genre}
              </span>

              {/* Title */}
              <h1 className="font-cyber text-2xl sm:text-3xl font-bold text-white leading-tight">
                {game.title}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3">
                <StarRating rating={game.rating} />
                <span className="font-cyber text-[#f5c518] font-bold text-sm">
                  {game.rating}
                </span>
                <span className="text-gray-600 text-xs">/ 5.0</span>
              </div>

              {/* Price */}
              <div className="pt-2">
                <p className="text-gray-600 text-xs font-cyber tracking-widest uppercase mb-1">Price</p>
                <p
                  className="font-cyber text-4xl font-black"
                  style={{ color: colors.text }}
                >
                  ${game.price.toFixed(2)}
                </p>
              </div>

              {/* Add to Cart / In Cart */}
              <button
                onClick={handleAdd}
                className={`btn-cyber w-full py-3.5 text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                  added
                    ? "bg-[#10b98120] border border-[#10b98160] text-[#10b981]"
                    : inCart
                    ? "btn-purple"
                    : "btn-solid"
                }`}
              >
                {added ? (
                  "✓ Added to Cart!"
                ) : inCart ? (
                  "✓ Already in Cart"
                ) : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                    Add to Cart
                  </>
                )}
              </button>

              {inCart && (
                <Link
                  to="/cart"
                  className="btn-cyber btn-neon w-full py-3 text-xs flex items-center justify-center gap-2"
                >
                  View Cart →
                </Link>
              )}
            </div>

            {/* Meta info */}
            <div className="cyber-card p-6 space-y-4">
              <h3 className="font-cyber text-xs tracking-widest text-gray-500 uppercase">
                Game Info
              </h3>
              {[
                { label: "Developer",    value: game.developer },
                { label: "Release Year", value: game.releaseYear },
                { label: "Platforms",    value: game.platforms.join(", ") },
                { label: "Genre",        value: game.genre },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-start gap-4">
                  <span className="text-gray-600 text-sm">{label}</span>
                  <span className="text-gray-200 text-sm font-medium text-right">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related games */}
        {related.length > 0 && (
          <section className="mt-20">
            <div className="mb-8">
              <p className="text-[#bf00ff] font-cyber text-xs tracking-widest uppercase mb-2">
                More {game.genre}
              </p>
              <h2 className="font-cyber text-2xl font-bold text-white">Related Games</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((g) => (
                <GameCard key={g.id} game={g} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
