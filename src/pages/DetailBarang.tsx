import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Package,
  Tag,
  Layers,
  Box,
  Calendar,
  Pencil,
  Trash2,
} from 'lucide-react';
import { supabase, type Barang, type Kategori } from '../lib/supabase';
import StokBadge from '../components/StokBadge';
import DeleteModal from '../components/DeleteModal';

interface DetailBarangProps {
  id: string;
  onBack: () => void;
  onEdit: (id: string) => void;
  onDeleted: () => void;
}

export default function DetailBarang({ id, onBack, onEdit, onDeleted }: DetailBarangProps) {
  const [barang, setBarang] = useState<Barang | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDelete, setShowDelete] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const { data } = await supabase
        .from('barang')
        .select('*, kategori(id, nama_kategori)')
        .eq('id', id)
        .maybeSingle();
      setBarang(data as Barang | null);
      setLoading(false);
    };
    fetch();
  }, [id]);

  const handleDelete = async () => {
    setDeleteLoading(true);
    await supabase.from('barang').delete().eq('id', id);
    setDeleteLoading(false);
    onDeleted();
  };

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div
          className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin"
          style={{ borderColor: '#00B4D8', borderTopColor: 'transparent' }}
        />
      </div>
    );
  }

  if (!barang) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <Package size={48} style={{ color: '#D1D5DB' }} className="mx-auto mb-4" />
        <p style={{ color: '#6B7280' }}>Barang tidak ditemukan.</p>
        <button
          onClick={onBack}
          className="mt-4 text-sm font-medium"
          style={{ color: '#00B4D8' }}
        >
          Kembali ke Dashboard
        </button>
      </div>
    );
  }

  const kategoriName = (barang.kategori as unknown as Kategori)?.nama_kategori ?? '—';

  const infoRows = [
    { icon: <Tag size={16} />, label: 'Kategori', value: kategoriName },
    { icon: <Layers size={16} />, label: 'Jumlah Stok', value: `${barang.stok} ${barang.satuan}` },
    { icon: <Box size={16} />, label: 'Satuan', value: barang.satuan },
    {
      icon: <Calendar size={16} />,
      label: 'Ditambahkan',
      value: formatDate(barang.created_at),
    },
    {
      icon: <Calendar size={16} />,
      label: 'Terakhir Diperbarui',
      value: formatDate(barang.updated_at),
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm font-medium mb-6 hover:opacity-80 transition-opacity"
        style={{ color: '#00B4D8' }}
      >
        <ArrowLeft size={16} />
        Kembali ke Dashboard
      </button>

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden" style={{ borderColor: '#E5E7EB' }}>
        {/* Header band */}
        <div
          className="h-3 w-full"
          style={{ background: 'linear-gradient(90deg, #00B4D8, #00A896)' }}
        />

        <div className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row gap-8">
            {/* Photo */}
            <div className="flex-shrink-0">
              {barang.foto ? (
                <img
                  src={barang.foto}
                  alt={barang.nama_barang}
                  className="w-40 h-40 rounded-2xl object-cover shadow-md"
                  onError={(e) => {
                    const el = e.target as HTMLImageElement;
                    el.style.display = 'none';
                  }}
                />
              ) : (
                <div
                  className="w-40 h-40 rounded-2xl flex items-center justify-center shadow-inner"
                  style={{ backgroundColor: '#E0F7FA' }}
                >
                  <Package size={48} style={{ color: '#00B4D8' }} />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between gap-4 mb-2">
                <h1 className="text-2xl font-bold" style={{ color: '#1F2937' }}>
                  {barang.nama_barang}
                </h1>
                <StokBadge stok={barang.stok} />
              </div>

              <div className="mt-6 space-y-4">
                {infoRows.map((row) => (
                  <div key={row.label} className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: '#E0F7FA', color: '#00B4D8' }}
                    >
                      {row.icon}
                    </div>
                    <div>
                      <p className="text-xs" style={{ color: '#6B7280' }}>
                        {row.label}
                      </p>
                      <p className="text-sm font-medium" style={{ color: '#1F2937' }}>
                        {row.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div
            className="flex gap-3 mt-8 pt-6 border-t"
            style={{ borderColor: '#E5E7EB' }}
          >
            <button
              onClick={() => onEdit(barang.id)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold hover:opacity-90 transition-opacity"
              style={{ backgroundColor: '#00A896' }}
            >
              <Pencil size={15} />
              Edit Barang
            </button>
            <button
              onClick={() => setShowDelete(true)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold hover:opacity-90 transition-opacity"
              style={{ backgroundColor: '#E63946' }}
            >
              <Trash2 size={15} />
              Hapus Barang
            </button>
          </div>
        </div>
      </div>

      <DeleteModal
        isOpen={showDelete}
        title="Hapus Barang"
        message={`Yakin ingin menghapus "${barang.nama_barang}"? Data tidak dapat dipulihkan.`}
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
        loading={deleteLoading}
      />
    </div>
  );
}
