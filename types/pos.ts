export type Product = {
  id: number;
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
};

export type CartItem = { product: Product; qty: number };
export type PaymentMethod = "TUNAI" | "QRIS" | "DEBIT";
export type Totals = { subtotal: number; tax: number; total: number };

export type Receipt = Totals & {
  code: string;
  items: CartItem[];
  paymentMethod: PaymentMethod;
  paidAmount: number;
  changeAmount: number;
};
