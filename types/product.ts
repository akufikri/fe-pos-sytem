import { z } from "zod";

// 1. Definisikan Skema Aturan Zod untuk memvalidasi data API saat runtime
export const externalPrdouctSchema = z.object({
  id: z.number(),
  price: z.number(),
  stock: z.number(),
});

// 2. Ekstrak Tipe Data murni untuk sensor TypeScript
export type ExternalProduct = z.infer<typeof externalPrdouctSchema>;
