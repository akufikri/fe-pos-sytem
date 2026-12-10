"use client";

import { useRouter } from "next/navigation";

export const TransactionCheckoutButton = () => {
  const router = useRouter();

  const handleCheckout = () => {
    console.log("Menyimpan data transaksi dari POS ke server...");

    router.push("/dashboard/success-receipt");
  };

  return (
    <>
      <button
        onClick={handleCheckout}
        className="bg-green-600 text-white font-medium px-4 py-2 rounded"
      >
        Selesaikan Pembayaran
      </button>
    </>
  );
};
