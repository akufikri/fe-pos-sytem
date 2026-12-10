import ProductCatalog from "@/components/ProductCatalog";
import { CounterItemButton } from "@/components/CounterItemButton";

export default async function ProductsPage() {
  const res = await fetch("https://dummyjson.com/products?limit=1");
  const data = await res.json();
  const featuredProduct = await data.products[0];
  return (
    <>
      <div className="p-6 space-y-6">
        <header>
          <h1 className="text-3xl font-extrabold">Manajemen Menu Kasir</h1>
          <p className="text-sm text-zinc-500">
            Ambil data langsung dari server tanpa API bottleneck.
          </p>
        </header>

        {/* 1. Komponen Server: Merender list produk langsung dari database */}
        <ProductCatalog />

        {/* 2. Komposisi: Menyisipkan komponen interaktif klien di dalam halaman server */}
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl flex justify-between items-center">
          <div>
            <h3 className="font-bold text-blue-900">
              Produk Unggulan Hari Ini
            </h3>
            <p className="text-sm text-blue-700">{featuredProduct.title}</p>
          </div>

          {/* Tombol interaktif yang memuat useState berjalan aman tanpa mengorbankan status server halaman induk */}
          <CounterItemButton />
        </div>
      </div>
    </>
  );
}
