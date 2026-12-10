import React from "react";
import { TransactionCheckoutButton } from "./TransactionCheckoutButton";

interface Product {
  id: number;
  title: string;
  price: number;
}

export default async function ProductCatalog() {
  const res = await fetch("https://dummyjson.com/products?limit=10");
  const data = await res.json();
  const products: Product[] = data.products;

  return (
    <>
      <div className="p-4 rounded-xl shadow-sm ">
        <div className="flex items-center justify-between w-full">
          <h2 className="text-xl font-bold mb-4">Katalog Inventaris Toko</h2>
        </div>
        <ul className="space-y-2">
          {products.map((item) => (
            <li
              key={item.id}
              className="p-2 bg-zinc-50  rounded flex justify-between text-black"
            >
              <div className="flex items-center gap-4">
                <span>{item.title}</span>
                <span className="font-mono font-bold text-blue-600">
                  ${item.price}
                </span>
              </div>
              <TransactionCheckoutButton />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
