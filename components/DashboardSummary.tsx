import React from "react";

async function getSalesData() {
  const res = await fetch("https://dummyjson.com/carts/1");
  if (!res.ok) throw new Error("Gagal mengambil data ringkasan penjualan");
  return res.json();
}

export default async function DashboardSummary() {
  const cartData = await getSalesData();

  return (
    <>
      <div className="p-4 border rounded-xl shadow-sm bg-background">
        <h3 className="text-sm font-medium text-zinc-100">
          Total Transaksi Kasir
        </h3>
        <p className="text-2xl font-bold text-zinc-100">
          ${cartData.discountedTotal}
        </p>
      </div>
    </>
  );
}
