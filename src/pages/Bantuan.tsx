import {
  HelpCircle,
  Plus,
  RefreshCw,
  Tags,
  Trash2,
  Search,
  CheckCircle,
} from 'lucide-react';

const sections = [
  {
    icon: <Plus size={20} />,
    title: 'Cara Menambah Barang Baru',
    color: '#00A896',
    bg: '#E6F4F1',
    steps: [
      'Buka halaman Dashboard dari menu navigasi atas.',
      'Klik tombol "Tambah Barang" di pojok kanan atas.',
      'Isi formulir: nama barang, pilih kategori, jumlah stok, satuan, dan URL foto (opsional).',
      'Klik tombol "Tambah Barang" berwarna hijau untuk menyimpan.',
      'Barang baru akan langsung muncul di tabel dashboard.',
    ],
  },
  {
    icon: <RefreshCw size={20} />,
    title: 'Cara Update Stok Barang',
    color: '#0284C7',
    bg: '#DBEAFE',
    steps: [
      'Buka halaman Dashboard.',
      'Cari barang yang stoknya ingin diperbarui menggunakan kolom pencarian.',
      'Klik tombol "Edit" (hijau) pada baris barang yang dimaksud.',
      'Ubah nilai stok pada kolom "Stok" sesuai jumlah terbaru.',
      'Klik tombol "Simpan Perubahan" untuk menyimpan.',
      'Status badge stok akan otomatis diperbarui sesuai nilai baru.',
    ],
  },
  {
    icon: <Tags size={20} />,
    title: 'Cara Mengelola Kategori',
    color: '#00B4D8',
    bg: '#E0F7FA',
    steps: [
      'Buka halaman "Kategori" dari menu navigasi atas.',
      'Untuk menambah kategori baru: klik tombol "Tambah Kategori", isi nama kategori, lalu klik "Simpan".',
      'Untuk mengubah nama kategori: klik tombol "Edit" pada baris kategori, ubah namanya, lalu klik "Simpan".',
      'Untuk menghapus kategori: klik tombol "Hapus", konfirmasi pada modal yang muncul.',
      'Catatan: menghapus kategori tidak akan menghapus barang di dalamnya.',
    ],
  },
  {
    icon: <Search size={20} />,
    title: 'Cara Mencari & Filter Barang',
    color: '#F4A261',
    bg: '#FEF3E2',
    steps: [
      'Buka halaman Dashboard.',
      'Gunakan kolom "Cari nama barang..." untuk mencari berdasarkan nama.',
      'Gunakan dropdown "Semua Kategori" untuk memfilter berdasarkan kategori tertentu.',
      'Kedua filter dapat digunakan secara bersamaan.',
      'Klik tombol "Detail" untuk melihat informasi lengkap sebuah barang.',
    ],
  },
  {
    icon: <Trash2 size={20} />,
    title: 'Cara Menghapus Data',
    color: '#E63946',
    bg: '#FEE2E2',
    steps: [
      'Untuk menghapus barang: klik tombol "Hapus" (merah) pada baris barang di dashboard, atau tombol "Hapus Barang" di halaman detail.',
      'Untuk menghapus kategori: buka halaman Kategori, lalu klik tombol "Hapus" pada kategori yang ingin dihapus.',
      'Akan muncul modal konfirmasi "Yakin ingin menghapus data ini?".',
      'Klik "Ya, Hapus" untuk melanjutkan penghapusan, atau "Batal" untuk membatalkan.',
      'PERHATIAN: Data yang sudah dihapus tidak dapat dipulihkan kembali.',
    ],
  },
];

export default function Bantuan() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm"
          style={{ background: 'linear-gradient(135deg, #00B4D8, #00A896)' }}
        >
          <HelpCircle size={24} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#1F2937' }}>
            Panduan Penggunaan
          </h1>
          <p className="text-sm mt-0.5" style={{ color: '#6B7280' }}>
            Panduan lengkap menggunakan sistem Frozeria untuk staf
          </p>
        </div>
      </div>

      {/* Quick Overview */}
      <div
        className="rounded-2xl p-5 mb-8 border"
        style={{
          background: 'linear-gradient(135deg, #E0F7FA 0%, #E6F4F1 100%)',
          borderColor: '#B2EBF2',
        }}
      >
        <h2 className="font-semibold mb-3" style={{ color: '#1F2937' }}>
          Tentang Frozeria
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: '#374151' }}>
          Frozeria adalah sistem manajemen stok frozen food yang membantu staf toko dalam memantau
          persediaan barang, mengelola kategori produk, serta melakukan pembaruan data stok secara
          efisien. Gunakan panduan di bawah ini untuk memahami cara kerja setiap fitur.
        </p>
      </div>

      {/* Guide Sections */}
      <div className="space-y-5">
        {sections.map((section, si) => (
          <div
            key={si}
            className="bg-white rounded-2xl shadow-sm border overflow-hidden"
            style={{ borderColor: '#E5E7EB' }}
          >
            {/* Section Header */}
            <div
              className="flex items-center gap-3 px-6 py-4 border-b"
              style={{ borderColor: '#E5E7EB', backgroundColor: '#FAFAFA' }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: section.bg, color: section.color }}
              >
                {section.icon}
              </div>
              <h2 className="font-semibold" style={{ color: '#1F2937' }}>
                {section.title}
              </h2>
            </div>

            {/* Steps */}
            <div className="px-6 py-4">
              <ol className="space-y-3">
                {section.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                      style={{ backgroundColor: section.bg, color: section.color }}
                    >
                      {i + 1}
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: '#374151' }}>
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Note */}
      <div
        className="mt-8 rounded-2xl p-5 flex items-start gap-3 border"
        style={{ backgroundColor: '#D1FAE5', borderColor: '#A7F3D0' }}
      >
        <CheckCircle size={20} style={{ color: '#2A9D8F', flexShrink: 0, marginTop: 2 }} />
        <div>
          <p className="text-sm font-semibold mb-1" style={{ color: '#065F46' }}>
            Tips Penting
          </p>
          <p className="text-sm" style={{ color: '#047857' }}>
            Selalu periksa status stok barang di dashboard setiap hari. Perhatikan badge oranye
            (Stok Menipis) dan merah (Stok Habis) sebagai sinyal untuk segera melakukan restock.
          </p>
        </div>
      </div>
    </div>
  );
}
