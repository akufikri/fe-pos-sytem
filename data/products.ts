import type { Product } from "../types/pos";

export const PRODUCTS: Product[] = [
  {
    id: 1,
    sku: "MNM-001",
    name: "Kopi Susu Aren 250ml",
    category: "Minuman",
    price: 18000,
    stock: 24,
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    sku: "MNM-002",
    name: "Air Mineral Botol 600ml",
    category: "Minuman",
    price: 5000,
    stock: 48,
    image:
      "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 3,
    sku: "MNM-003",
    name: "Teh Melati Dingin 350ml",
    category: "Minuman",
    price: 8500,
    stock: 19,
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 4,
    sku: "MNM-004",
    name: "Susu UHT Full Cream 1L",
    category: "Minuman",
    price: 21500,
    stock: 11,
    image:
      "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 5,
    sku: "SNK-001",
    name: "Keripik Kentang Original 68g",
    category: "Makanan Ringan",
    price: 12000,
    stock: 15,
    image:
      "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 6,
    sku: "SNK-002",
    name: "Roti Tawar Gandum Kupas",
    category: "Makanan Ringan",
    price: 19000,
    stock: 4,
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 7,
    sku: "SNK-003",
    name: "Biskuit Cokelat Hitam 120g",
    category: "Makanan Ringan",
    price: 14500,
    stock: 22,
    image:
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 8,
    sku: "SNK-004",
    name: "Kacang Panggang Madu 80g",
    category: "Makanan Ringan",
    price: 16000,
    stock: 9,
    image:
      "https://images.unsplash.com/photo-1536591375667-f4f63274e55c?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 9,
    sku: "SBK-001",
    name: "Beras Pandan Wangi 5kg",
    category: "Kebutuhan Pokok",
    price: 76000,
    stock: 7,
    image:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 10,
    sku: "SBK-002",
    name: "Minyak Goreng Pouch 2L",
    category: "Kebutuhan Pokok",
    price: 36500,
    stock: 14,
    image:
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 11,
    sku: "SBK-003",
    name: "Gula Pasir Kristal 1kg",
    category: "Kebutuhan Pokok",
    price: 17500,
    stock: 20,
    image:
      "https://images.unsplash.com/photo-1581441363689-1f3c3c414635?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 12,
    sku: "SBK-004",
    name: "Telur Ayam Negeri (10 Butir)",
    category: "Kebutuhan Pokok",
    price: 28000,
    stock: 3,
    image:
      "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 13,
    sku: "PRW-001",
    name: "Sabun Cair Antibakteri 450ml",
    category: "Perawatan Diri",
    price: 26000,
    stock: 16,
    image:
      "https://images.unsplash.com/photo-1584305574647-0cc949a235f8?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 14,
    sku: "PRW-002",
    name: "Pasta Gigi Herbal 190g",
    category: "Perawatan Diri",
    price: 15500,
    stock: 29,
    image:
      "https://images.unsplash.com/photo-1559591937-e6821882556b?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 15,
    sku: "PRW-003",
    name: "Tisu Wajah 250 Sheets",
    category: "Perawatan Diri",
    price: 13000,
    stock: 0,
    image:
      "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 16,
    sku: "ATK-001",
    name: "Buku Catatan Grid A5",
    category: "Alat Tulis",
    price: 22000,
    stock: 18,
    image:
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=400&q=80",
  },
];

export const CATEGORIES = [
  "Semua",
  "Minuman",
  "Makanan Ringan",
  "Kebutuhan Pokok",
  "Perawatan Diri",
  "Alat Tulis",
];
