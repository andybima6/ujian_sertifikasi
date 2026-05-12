/*
  # Frozeria Frozen Food Stock Management

  ## Tables Created
  1. `kategori` – Product category master data
     - `id` (uuid, PK)
     - `nama_kategori` (text, unique category name)
     - `created_at`, `updated_at` timestamps

  2. `barang` – Product/item master data
     - `id` (uuid, PK)
     - `nama_barang` (text, product name)
     - `id_kategori` (uuid, FK → kategori)
     - `stok` (integer, current stock quantity)
     - `satuan` (text, unit e.g. pcs, pack, box)
     - `foto` (text, photo URL or path, nullable)
     - `created_at`, `updated_at` timestamps

  ## Security
  - RLS enabled on both tables
  - Public read access (anonymous users can view)
  - Authenticated users can insert, update, delete

  ## Notes
  - kategori.nama_kategori is unique to prevent duplicates
  - barang.stok defaults to 0
  - Foreign key from barang.id_kategori → kategori.id with CASCADE DELETE
*/

CREATE TABLE IF NOT EXISTS kategori (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nama_kategori text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS barang (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nama_barang text NOT NULL,
  id_kategori uuid REFERENCES kategori(id) ON DELETE SET NULL,
  stok integer NOT NULL DEFAULT 0,
  satuan text NOT NULL DEFAULT 'pcs',
  foto text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Indexes for frequent queries
CREATE INDEX IF NOT EXISTS idx_barang_id_kategori ON barang(id_kategori);
CREATE INDEX IF NOT EXISTS idx_barang_nama ON barang(nama_barang);
CREATE INDEX IF NOT EXISTS idx_barang_stok ON barang(stok);

-- Auto-update updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE OR REPLACE TRIGGER update_kategori_updated_at
  BEFORE UPDATE ON kategori
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE OR REPLACE TRIGGER update_barang_updated_at
  BEFORE UPDATE ON barang
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- RLS
ALTER TABLE kategori ENABLE ROW LEVEL SECURITY;
ALTER TABLE barang ENABLE ROW LEVEL SECURITY;

-- Kategori policies
CREATE POLICY "Anyone can view kategori"
  ON kategori FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert kategori"
  ON kategori FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update kategori"
  ON kategori FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete kategori"
  ON kategori FOR DELETE
  TO authenticated
  USING (true);

-- Barang policies
CREATE POLICY "Anyone can view barang"
  ON barang FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert barang"
  ON barang FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update barang"
  ON barang FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete barang"
  ON barang FOR DELETE
  TO authenticated
  USING (true);
