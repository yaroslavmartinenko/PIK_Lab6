import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { GAMES_DATA, GENRE_COLORS } from "../data/games";
import GameCard from "../components/GameCard";

const categories = [
  { genre: "RPG",      icon: "⚔️",  desc: "Масштабні пригоди та розвиток героя" },
  { genre: "FPS",      icon: "🎯",  desc: "Тактичні шутери та бойові арени" },
  { genre: "Strategy", icon: "🌌",  desc: "Керуй арміями та цивілізаціями" },
  { genre: "Horror",   icon: "👾",  desc: "Атмосферний жах та виживання" },
];

function HeroParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 3 + 1 + "px",
            height: Math.random() * 3 + 1 + "px",
            background: i % 3 === 0 ? "#00f5ff" : i % 3 === 1 ? "#bf00ff" : "#ff0080",
            left: Math.random() * 100 + "%",
            top: Math.random() * 100 + "%",
            opacity: Math.random() * 0.6 + 0.2,
            animation: `float ${Math.random() * 4 + 3}s ease-in-out ${Math.random() * 2}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const featured = GAMES_DATA.filter((g) => g.rating >= 4.6).slice(0, 4);

  useEffect(() => {
    document.title = "NEBULA GAMES — Your Gateway to the Digital Universe";
  }, []);

  return (
    <div className="page-container overflow-hidden">
      {/* ── HERO ── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center grid-bg overflow-hidden"
      >
        {/* Background glow blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00f5ff08] rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#bf00ff08] rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ff008005] rounded-full blur-3xl pointer-events-none" />

        <HeroParticles />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          {/* Top badge */}
          <div className="inline-flex items-center gap-2 border border-[#00f5ff30] rounded-full px-4 py-1.5 mb-8 text-[#00f5ff] text-xs font-cyber tracking-widest bg-[#00f5ff08]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00f5ff] animate-pulse" />
            NEW SEASON 2089 — LIVE NOW
          </div>

          {/* Headline */}
          <h1 className="font-cyber text-5xl sm:text-7xl font-black mb-4 leading-none tracking-tight">
            <span className="text-white block">YOUR GATEWAY</span>
            <span className="block mt-1">
              <span
                className="text-transparent bg-clip-text"
                style={{
                  backgroundImage: "linear-gradient(135deg, #00f5ff 0%, #bf00ff 50%, #ff0080 100%)",
                }}
              >
                TO THE DIGITAL
              </span>
            </span>
            <span className="text-white block mt-1">UNIVERSE</span>
          </h1>

          <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mt-6 mb-10 leading-relaxed">
            Відкрий понад <span className="text-[#00f5ff] font-semibold">1,200+ ігор</span> у Nebula Games.
            Нові релізи щотижня, ексклюзивні знижки та миттєва доставка.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/catalog" className="btn-cyber btn-solid px-8 py-3 text-sm">
              Explore Catalog
            </Link>
            <Link to="/catalog" className="btn-cyber btn-neon px-8 py-3 text-sm">
              New Releases
            </Link>
          </div>

          {/* Stats row */}
          <div className="mt-16 grid grid-cols-3 gap-4 max-w-lg mx-auto">
            {[
              { val: "1.2K+", label: "Games" },
              { val: "240K", label: "Players" },
              { val: "4.9★", label: "Rating" },
            ].map(({ val, label }) => (
              <div key={label} className="text-center">
                <div className="font-cyber text-2xl font-bold text-[#00f5ff]">{val}</div>
                <div className="text-gray-500 text-xs tracking-widest uppercase mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600 text-xs tracking-widest animate-bounce">
          <span>SCROLL</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-[#00f5ff] font-cyber text-xs tracking-widest uppercase mb-3">
            Browse by Genre
          </p>
          <h2 className="font-cyber text-3xl sm:text-4xl font-bold text-white">
            Game Categories
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map(({ genre, icon, desc }) => {
            const colors = GENRE_COLORS[genre] || { bg: "#00f5ff20", border: "#00f5ff60", text: "#00f5ff" };
            return (
              <Link
                key={genre}
                to={`/catalog?genre=${genre}`}
                className="group relative overflow-hidden rounded-xl p-6 border transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: colors.bg,
                  borderColor: colors.border.replace("60", "30"),
                }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: colors.bg }}
                />
                <div className="relative z-10">
                  <span className="text-4xl mb-4 block">{icon}</span>
                  <h3
                    className="font-cyber text-base font-bold mb-2"
                    style={{ color: colors.text }}
                  >
                    {genre}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                  <div
                    className="mt-4 flex items-center gap-1 text-xs font-cyber font-semibold tracking-wider"
                    style={{ color: colors.text }}
                  >
                    Explore
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:translate-x-1 transition-transform">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── FEATURED GAMES ── */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-4">
          <div>
            <p className="text-[#bf00ff] font-cyber text-xs tracking-widest uppercase mb-3">
              Top Rated
            </p>
            <h2 className="font-cyber text-3xl sm:text-4xl font-bold text-white">
              Featured Games
            </h2>
          </div>
          <Link
            to="/catalog"
            className="btn-cyber btn-purple text-xs px-6 py-2.5 self-start sm:self-auto"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((game, i) => (
            <div
              key={game.id}
              style={{ animationDelay: `${i * 0.1}s`, animationFillMode: "both" }}
              className="animate-[fadeInUp_0.5s_ease-out_forwards]"
            >
              <GameCard game={game} />
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto relative overflow-hidden rounded-2xl p-px">
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: "linear-gradient(135deg, #00f5ff40, #bf00ff40, #ff008040)",
            }}
          />
          <div className="relative rounded-2xl bg-[#0d0d1a] px-8 py-14 text-center grid-bg">
            <h2 className="font-cyber text-3xl sm:text-4xl font-bold text-white mb-4">
              Готовий до гри?
            </h2>
            <p className="text-gray-400 text-lg max-w-lg mx-auto mb-8">
              Приєднуйся до 240,000+ геймерів. Миттєвий доступ після покупки.
            </p>
            <Link to="/catalog" className="btn-cyber btn-solid px-10 py-3 text-sm">
              Start Shopping
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1a1a2e] py-8 px-4 text-center text-gray-600 text-sm">
        <p className="font-cyber text-xs tracking-widest text-gray-700">
          © 2089 NEBULA GAMES CORPORATION — ALL RIGHTS RESERVED ACROSS ALL DIMENSIONS
        </p>
      </footer>
    </div>
  );
}
