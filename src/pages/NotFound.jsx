import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page-container flex items-center justify-center">
      <div className="text-center animate-[fadeInUp_0.5s_ease-out_forwards]">
        <p className="font-cyber text-[8rem] font-black leading-none text-transparent bg-clip-text"
           style={{ backgroundImage: "linear-gradient(135deg, #00f5ff, #bf00ff)" }}>
          404
        </p>
        <h2 className="font-cyber text-2xl font-bold text-white mb-3">Page Not Found</h2>
        <p className="text-gray-500 mb-8 max-w-sm mx-auto">
          Цей сектор Всесвіту не існує. Поверніться назад і продовжуйте пошуки.
        </p>
        <Link to="/" className="btn-cyber btn-solid px-8 py-3 text-sm">
          Return to Home
        </Link>
      </div>
    </div>
  );
}
