import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Kategori = {
  id: string;
  nama_kategori: string;
  created_at: string;
  updated_at: string;
};

export type Barang = {
  id: string;
  nama_barang: string;
  id_kategori: string | null;
  stok: number;
  satuan: string;
  foto: string | null;
  created_at: string;
  updated_at: string;
  kategori?: Kategori | null;
};
