import Link from "next/link";
import React from "react";

interface ProductDetailProps {
  params: Promise<{
    id: string;
  }>;
}

// https://pos-system.com/dashboard/products/100, ---> url: "/dashboard/products/:id"

export default async function DetailProductsPage({
  params,
}: ProductDetailProps) {
  const { id } = await params; // extractor : { "id": 100, "title": "Product abcd" }
  return (
    <>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-2">Detail Inventaris Produk</h1>
        <div className="p-4 bg-zinc-100 rounded-lg inline-block font-mono text-black">
          Mencari data Produk dengan ID Kunci:{" "}
          <span className="text-blue-600 font-bold">#{id}</span>
          <br />
          <Link href={"/dashboard/products"}>Back</Link>
        </div>
      </div>
    </>
  );
}
