import { useState, useEffect, useCallback } from 'react';
import {
  Package,
  Tags,
  AlertTriangle,
  XCircle,
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  ChevronDown,
  RefreshCw,
} from 'lucide-react';
import { supabase, type Barang, type Kategori } from '../lib/supabase';
import StokBadge from '../components/StokBadge';
import DeleteModal from '../components/DeleteModal';

type SubPage = 'list' | 'detail' | 'form';

interface DashboardProps {
  onNavigateToDetail: (id: string) => void;
  onNavigateToForm: (id?: string) => void;
}

export default function Dashboard({ onNavigateToDetail, onNavigateToForm }: DashboardProps) {
  const [barangList, setBarangList] = useState<Barang[]>([]);
  const [kategoriList, setKategoriList] = useState<Kategori[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterKategori, setFilterKategori] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Barang | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    const [barangRes, kategoriRes] = await Promise.all([
      supabase
        .from('barang')
        .select('*, kategori(id, nama_kategori)')
        .order('nama_barang'),
      supabase.from('kategori').select('*').order('nama_kategori'),
    ]);
    if (barangRes.data) setBarangList(barangRes.data as Barang[]);
    if (kategoriRes.data) setKategoriList(kategoriRes.data as Kategori[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const filtered = barangList.filter((b) => {
    const matchSearch = b.nama_barang.toLowerCase().includes(search.toLowerCase());
    const matchKategori = filterKategori === '' || b.id_kategori === filterKategori;
    return matchSearch && matchKategori;
  });

  const totalBarang = barangList.length;
  const totalKategori = kategoriList.length;
  const stokMenipis = barangList.filter((b) => b.stok > 0 && b.stok < 20).length;
  const stokHabis = barangList.filter((b) => b.stok === 0).length;

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    await supabase.from('barang').delete().eq('id', deleteTarget.id);
    setBarangList((prev) => prev.filter((b) => b.id !== deleteTarget.id));
    setDeleteTarget(null);
    setDeleteLoading(false);
  };

  const statCards = [
    {
      label: 'Total Barang',
      value: totalBarang,
      icon: <Package size={22} />,
      color: '#00B4D8',
      bg: '#E0F7FA',
    },
    {
      label: 'Total Kategori',
      value: totalKategori,
      icon: <Tags size={22} />,
      color: '#00A896',
      bg: '#E6F4F1',
    },
    {
      label: 'Stok Menipis',
      value: stokMenipis,
      icon: <AlertTriangle size={22} />,
      color: '#F4A261',
      bg: '#FEF3E2',
    },
    {
      label: 'Stok Habis',
      value: stokHabis,
      icon: <XCircle size={22} />,
      color: '#E63946',
      bg: '#FEE2E2',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#1F2937' }}>
            Dashboard Stok
          </h1>
          <p className="text-sm mt-1" style={{ color: '#6B7280' }}>
            Kelola dan pantau stok frozen food Anda
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchData}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium transition-colors hover:bg-gray-50"
            style={{ borderColor: '#E5E7EB', color: '#6B7280' }}
          >
            <RefreshCw size={15} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <button
            onClick={() => onNavigateToForm()}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-semibold shadow-sm hover:opacity-90 transition-opacity"
            style={{ backgroundColor: '#00A896' }}
          >
            <Plus size={16} />
            Tambah Barang
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-2xl p-5 shadow-sm border"
            style={{ borderColor: '#E5E7EB' }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium mb-1" style={{ color: '#6B7280' }}>
                  {card.label}
                </p>
                <p className="text-3xl font-bold" style={{ color: card.color }}>
                  {loading ? '—' : card.value}
                </p>
              </div>
              <div
                className="p-2.5 rounded-xl"
                style={{ backgroundColor: card.bg, color: card.color }}
              >
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border p-4 mb-6" style={{ borderColor: '#E5E7EB' }}>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: '#9CA3AF' }}
            />
            <input
              type="text"
              placeholder="Cari nama barang..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 transition-shadow"
              style={{
                borderColor: '#E5E7EB',
                color: '#1F2937',
              }}
            />
          </div>
          <div className="relative">
            <ChevronDown
              size={16}
              className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: '#9CA3AF' }}
            />
            <select
              value={filterKategori}
              onChange={(e) => setFilterKategori(e.target.value)}
              className="appearance-none pr-9 pl-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 transition-shadow min-w-[180px]"
              style={{ borderColor: '#E5E7EB', color: '#1F2937' }}
            >
              <option value="">Semua Kategori</option>
              {kategoriList.map((k) => (
                <option key={k.id} value={k.id}>
                  {k.nama_kategori}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden" style={{ borderColor: '#E5E7EB' }}>
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div
              className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin"
              style={{ borderColor: '#00B4D8', borderTopColor: 'transparent' }}
            />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <Package size={40} style={{ color: '#D1D5DB' }} />
            <p className="text-sm" style={{ color: '#9CA3AF' }}>
              Tidak ada barang ditemukan
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ backgroundColor: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6B7280' }}>
                    No
                  </th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6B7280' }}>
                    Nama Barang
                  </th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6B7280' }}>
                    Kategori
                  </th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6B7280' }}>
                    Stok
                  </th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6B7280' }}>
                    Satuan
                  </th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6B7280' }}>
                    Status
                  </th>
                  <th className="text-center px-6 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6B7280' }}>
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((barang, idx) => (
                  <tr
                    key={barang.id}
                    className="border-b last:border-b-0 hover:bg-gray-50/50 transition-colors"
                    style={{ borderColor: '#E5E7EB' }}
                  >
                    <td className="px-6 py-4 text-sm" style={{ color: '#6B7280' }}>
                      {idx + 1}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {barang.foto ? (
                          <img
                            src={barang.foto}
                            alt={barang.nama_barang}
                            className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none';
                            }}
                          />
                        ) : (
                          <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: '#E0F7FA' }}
                          >
                            <Package size={18} style={{ color: '#00B4D8' }} />
                          </div>
                        )}
                        <span className="text-sm font-medium" style={{ color: '#1F2937' }}>
                          {barang.nama_barang}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm" style={{ color: '#6B7280' }}>
                      {(barang.kategori as unknown as Kategori)?.nama_kategori ?? '—'}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold" style={{ color: '#1F2937' }}>
                      {barang.stok}
                    </td>
                    <td className="px-6 py-4 text-sm" style={{ color: '#6B7280' }}>
                      {barang.satuan}
                    </td>
                    <td className="px-6 py-4">
                      <StokBadge stok={barang.stok} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => onNavigateToDetail(barang.id)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white transition-opacity hover:opacity-85"
                          style={{ backgroundColor: '#0284C7' }}
                          title="Detail"
                        >
                          <Eye size={13} />
                          Detail
                        </button>
                        <button
                          onClick={() => onNavigateToForm(barang.id)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white transition-opacity hover:opacity-85"
                          style={{ backgroundColor: '#00A896' }}
                          title="Edit"
                        >
                          <Pencil size={13} />
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteTarget(barang)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white transition-opacity hover:opacity-85"
                          style={{ backgroundColor: '#E63946' }}
                          title="Hapus"
                        >
                          <Trash2 size={13} />
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <DeleteModal
        isOpen={!!deleteTarget}
        title="Hapus Barang"
        message={`Yakin ingin menghapus "${deleteTarget?.nama_barang}"? Data tidak dapat dipulihkan.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleteLoading}
      />
    </div>
  );
}
