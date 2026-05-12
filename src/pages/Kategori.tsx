import { useState, useEffect, useCallback } from 'react';
import { Plus, Pencil, Trash2, Tags, X, Save, RefreshCw } from 'lucide-react';
import { supabase, type Kategori as KategoriType } from '../lib/supabase';
import DeleteModal from '../components/DeleteModal';

export default function Kategori() {
  const [list, setList] = useState<KategoriType[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<KategoriType | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const [modal, setModal] = useState<{ open: boolean; item: KategoriType | null }>({
    open: false,
    item: null,
  });
  const [formValue, setFormValue] = useState('');
  const [formError, setFormError] = useState('');
  const [formLoading, setFormLoading] = useState(false);

  const fetchList = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from('kategori')
      .select('*')
      .order('nama_kategori');
    if (data) setList(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const openAdd = () => {
    setFormValue('');
    setFormError('');
    setModal({ open: true, item: null });
  };

  const openEdit = (item: KategoriType) => {
    setFormValue(item.nama_kategori);
    setFormError('');
    setModal({ open: true, item });
  };

  const closeModal = () => setModal({ open: false, item: null });

  const handleSave = async () => {
    if (!formValue.trim()) {
      setFormError('Nama kategori wajib diisi');
      return;
    }
    setFormLoading(true);

    if (modal.item) {
      await supabase
        .from('kategori')
        .update({ nama_kategori: formValue.trim() })
        .eq('id', modal.item.id);
    } else {
      await supabase.from('kategori').insert({ nama_kategori: formValue.trim() });
    }

    await fetchList();
    setFormLoading(false);
    closeModal();
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    await supabase.from('kategori').delete().eq('id', deleteTarget.id);
    setList((prev) => prev.filter((k) => k.id !== deleteTarget.id));
    setDeleteTarget(null);
    setDeleteLoading(false);
  };

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#1F2937' }}>
            Manajemen Kategori
          </h1>
          <p className="text-sm mt-1" style={{ color: '#6B7280' }}>
            Kelola kategori produk frozen food Anda
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchList}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium transition-colors hover:bg-gray-50"
            style={{ borderColor: '#E5E7EB', color: '#6B7280' }}
          >
            <RefreshCw size={15} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <button
            onClick={openAdd}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-semibold shadow-sm hover:opacity-90 transition-opacity"
            style={{ backgroundColor: '#00A896' }}
          >
            <Plus size={16} />
            Tambah Kategori
          </button>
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
        ) : list.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <Tags size={40} style={{ color: '#D1D5DB' }} />
            <p className="text-sm" style={{ color: '#9CA3AF' }}>
              Belum ada kategori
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
                    Nama Kategori
                  </th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6B7280' }}>
                    Ditambahkan
                  </th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6B7280' }}>
                    Diperbarui
                  </th>
                  <th className="text-center px-6 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6B7280' }}>
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {list.map((item, idx) => (
                  <tr
                    key={item.id}
                    className="border-b last:border-b-0 hover:bg-gray-50/50 transition-colors"
                    style={{ borderColor: '#E5E7EB' }}
                  >
                    <td className="px-6 py-4 text-sm" style={{ color: '#6B7280' }}>
                      {idx + 1}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: '#E0F7FA', color: '#00B4D8' }}
                        >
                          <Tags size={15} />
                        </div>
                        <span className="text-sm font-medium" style={{ color: '#1F2937' }}>
                          {item.nama_kategori}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm" style={{ color: '#6B7280' }}>
                      {formatDate(item.created_at)}
                    </td>
                    <td className="px-6 py-4 text-sm" style={{ color: '#6B7280' }}>
                      {formatDate(item.updated_at)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => openEdit(item)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white transition-opacity hover:opacity-85"
                          style={{ backgroundColor: '#00A896' }}
                        >
                          <Pencil size={13} />
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteTarget(item)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white transition-opacity hover:opacity-85"
                          style={{ backgroundColor: '#E63946' }}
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

      {/* Add/Edit Modal */}
      {modal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={closeModal}
          />
          <div className="relative bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm mx-4">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-3 mb-5">
              <div
                className="p-2 rounded-xl"
                style={{ backgroundColor: '#E0F7FA', color: '#00B4D8' }}
              >
                <Tags size={18} />
              </div>
              <h2 className="text-lg font-bold" style={{ color: '#1F2937' }}>
                {modal.item ? 'Edit Kategori' : 'Tambah Kategori'}
              </h2>
            </div>

            <div className="mb-5">
              <label className="block text-sm font-medium mb-1.5" style={{ color: '#374151' }}>
                Nama Kategori <span style={{ color: '#E63946' }}>*</span>
              </label>
              <input
                type="text"
                value={formValue}
                onChange={(e) => {
                  setFormValue(e.target.value);
                  setFormError('');
                }}
                placeholder="Contoh: Daging & Seafood"
                className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 transition-shadow"
                style={{ borderColor: formError ? '#E63946' : '#E5E7EB', color: '#1F2937' }}
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && handleSave()}
              />
              {formError && (
                <p className="text-xs mt-1" style={{ color: '#E63946' }}>
                  {formError}
                </p>
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={closeModal}
                disabled={formLoading}
                className="flex-1 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors hover:bg-gray-50 disabled:opacity-50"
                style={{ borderColor: '#E5E7EB', color: '#6B7280' }}
              >
                Batal
              </button>
              <button
                onClick={handleSave}
                disabled={formLoading}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
                style={{ backgroundColor: '#2A9D8F' }}
              >
                <Save size={14} />
                {formLoading ? 'Menyimpan...' : 'Simpan'}
              </button>
            </div>
          </div>
        </div>
      )}

      <DeleteModal
        isOpen={!!deleteTarget}
        title="Hapus Kategori"
        message={`Yakin ingin menghapus kategori "${deleteTarget?.nama_kategori}"? Barang yang menggunakan kategori ini tidak akan ikut terhapus.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleteLoading}
      />
    </div>
  );
}
