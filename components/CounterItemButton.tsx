"use client"; // 👈 REGISTER SEBAGAI CLIENT COMPONENT

import React, { useState } from "react";

export function CounterItemButton() {
  const [quantity, setQuantity] = useState(1); // Sah digunakan karena sudah ada "use client"

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
        className="px-2 py-1 bg-zinc-200 rounded text-black"
      >
        -
      </button>
      <span className="font-bold w-8 text-center text-black">{quantity}</span>
      <button
        onClick={() => setQuantity((prev) => prev + 1)}
        className="px-2 py-1 bg-zinc-200 rounded text-black"
      >
        +
      </button>
    </div>
  );
}
