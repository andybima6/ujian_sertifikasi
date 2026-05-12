/*
  # Seed Sample Data for Frozeria

  Inserts initial kategori and barang data for demo purposes.
  Uses ON CONFLICT DO NOTHING to be idempotent.
*/

INSERT INTO kategori (id, nama_kategori) VALUES
  ('11111111-0000-0000-0000-000000000001', 'Daging & Seafood'),
  ('11111111-0000-0000-0000-000000000002', 'Sayuran Beku'),
  ('11111111-0000-0000-0000-000000000003', 'Olahan Siap Saji'),
  ('11111111-0000-0000-0000-000000000004', 'Minuman & Es Krim'),
  ('11111111-0000-0000-0000-000000000005', 'Roti & Kue Beku')
ON CONFLICT (nama_kategori) DO NOTHING;

INSERT INTO barang (nama_barang, id_kategori, stok, satuan, foto) VALUES
  ('Udang Kupas Beku 500gr', '11111111-0000-0000-0000-000000000001', 45, 'pack', 'https://images.pexels.com/photos/566345/pexels-photo-566345.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Fillet Ayam Beku 1kg', '11111111-0000-0000-0000-000000000001', 30, 'pack', 'https://images.pexels.com/photos/616353/pexels-photo-616353.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Cumi-Cumi Beku 500gr', '11111111-0000-0000-0000-000000000001', 12, 'pack', 'https://images.pexels.com/photos/1234794/pexels-photo-1234794.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Ikan Salmon Slice Beku', '11111111-0000-0000-0000-000000000001', 0, 'pack', 'https://images.pexels.com/photos/3296279/pexels-photo-3296279.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Brokoli Beku 500gr', '11111111-0000-0000-0000-000000000002', 55, 'pack', 'https://images.pexels.com/photos/399629/pexels-photo-399629.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Edamame Beku 400gr', '11111111-0000-0000-0000-000000000002', 18, 'pack', 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Kentang Goreng Beku 1kg', '11111111-0000-0000-0000-000000000002', 60, 'pack', 'https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Nugget Ayam 500gr', '11111111-0000-0000-0000-000000000003', 8, 'box', 'https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Sosis Sapi 10pcs', '11111111-0000-0000-0000-000000000003', 25, 'pack', 'https://images.pexels.com/photos/1603901/pexels-photo-1603901.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Dimsum Ayam Beku', '11111111-0000-0000-0000-000000000003', 0, 'box', 'https://images.pexels.com/photos/955137/pexels-photo-955137.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Es Krim Vanilla 1L', '11111111-0000-0000-0000-000000000004', 20, 'pcs', 'https://images.pexels.com/photos/1343504/pexels-photo-1343504.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Es Krim Coklat Cup', '11111111-0000-0000-0000-000000000004', 15, 'pcs', 'https://images.pexels.com/photos/2387819/pexels-photo-2387819.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Croissant Beku 6pcs', '11111111-0000-0000-0000-000000000005', 10, 'box', 'https://images.pexels.com/photos/3892469/pexels-photo-3892469.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Roti Tawar Beku', '11111111-0000-0000-0000-000000000005', 35, 'pack', 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=400')
ON CONFLICT DO NOTHING;
