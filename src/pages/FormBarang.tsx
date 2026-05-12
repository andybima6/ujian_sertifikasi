import { useState, useEffect } from 'react';
import { ArrowLeft, Save, Package, Image as ImageIcon } from 'lucide-react';
import { supabase, type Kategori } from '../lib/supabase';

interface FormBarangProps {
  id?: string;
  onBack: () => void;
  onSaved: () => void;
}

export default function FormBarang({ id, onBack, onSaved }: FormBarangProps) {
  const isEdit = !!id;

  const [form, setForm] = useState({
    nama_barang: '',
    id_kategori: '',
    stok: 0,
    satuan: 'pcs',
    foto: '',
  });
  const [kategoriList, setKategoriList] = useState<Kategori[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const init = async () => {
      setFetching(true);
      const { data: kData } = await supabase
        .from('kategori')
        .select('*')
        .order('nama_kategori');
      if (kData) setKategoriList(kData);

      if (isEdit && id) {
        const { data } = await supabase
          .from('barang')
          .select('*')
          .eq('id', id)
          .maybeSingle();
        if (data) {
          setForm({
            nama_barang: data.nama_barang,
            id_kategori: data.id_kategori ?? '',
            stok: data.stok,
            satuan: data.satuan,
            foto: data.foto ?? '',
          });
        }
      }
      setFetching(false);
    };
    init();
  }, [id, isEdit]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.nama_barang.trim()) e.nama_barang = 'Nama barang wajib diisi';
    if (!form.id_kategori) e.id_kategori = 'Kategori wajib dipilih';
    if (form.stok < 0) e.stok = 'Stok tidak boleh negatif';
    if (!form.satuan.trim()) e.satuan = 'Satuan wajib diisi';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    const payload = {
      nama_barang: form.nama_barang.trim(),
      id_kategori: form.id_kategori || null,
      stok: form.stok,
      satuan: form.satuan.trim(),
      foto: form.foto.trim() || null,
    };

    if (isEdit && id) {
      await supabase.from('barang').update(payload).eq('id', id);
    } else {
      await supabase.from('barang').insert(payload);
    }

    setLoading(false);
    onSaved();
  };

  const satuanOptions = ['pcs', 'pack', 'box', 'kg', 'gram', 'liter', 'botol', 'karton'];

  if (fetching) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div
          className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin"
          style={{ borderColor: '#00B4D8', borderTopColor: 'transparent' }}
        />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm font-medium mb-6 hover:opacity-80 transition-opacity"
        style={{ color: '#00B4D8' }}
      >
        <ArrowLeft size={16} />
        Kembali ke Dashboard
      </button>

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden" style={{ borderColor: '#E5E7EB' }}>
        <div
          className="h-3 w-full"
          style={{ background: 'linear-gradient(90deg, #00B4D8, #00A896)' }}
        />
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div
              className="p-2.5 rounded-xl"
              style={{ backgroundColor: '#E0F7FA', color: '#00B4D8' }}
            >
              <Package size={20} />
            </div>
            <h1 className="text-xl font-bold" style={{ color: '#1F2937' }}>
              {isEdit ? 'Edit Barang' : 'Tambah Barang Baru'}
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Nama Barang */}
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: '#374151' }}>
                Nama Barang <span style={{ color: '#E63946' }}>*</span>
              </label>
              <input
                type="text"
                value={form.nama_barang}
                onChange={(e) => setForm({ ...form, nama_barang: e.target.value })}
                placeholder="Contoh: Nugget Ayam 500gr"
                className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 transition-shadow"
                style={{ borderColor: errors.nama_barang ? '#E63946' : '#E5E7EB', color: '#1F2937' }}
              />
              {errors.nama_barang && (
                <p className="text-xs mt-1" style={{ color: '#E63946' }}>
                  {errors.nama_barang}
                </p>
              )}
            </div>

            {/* Kategori */}
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: '#374151' }}>
                Kategori <span style={{ color: '#E63946' }}>*</span>
              </label>
              <select
                value={form.id_kategori}
                onChange={(e) => setForm({ ...form, id_kategori: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 transition-shadow"
                style={{ borderColor: errors.id_kategori ? '#E63946' : '#E5E7EB', color: '#1F2937' }}
              >
                <option value="">-- Pilih Kategori --</option>
                {kategoriList.map((k) => (
                  <option key={k.id} value={k.id}>
                    {k.nama_kategori}
                  </option>
                ))}
              </select>
              {errors.id_kategori && (
                <p className="text-xs mt-1" style={{ color: '#E63946' }}>
                  {errors.id_kategori}
                </p>
              )}
            </div>

            {/* Stok & Satuan */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: '#374151' }}>
                  Stok <span style={{ color: '#E63946' }}>*</span>
                </label>
                <input
                  type="number"
                  min={0}
                  value={form.stok}
                  onChange={(e) => setForm({ ...form, stok: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 transition-shadow"
                  style={{ borderColor: errors.stok ? '#E63946' : '#E5E7EB', color: '#1F2937' }}
                />
                {errors.stok && (
                  <p className="text-xs mt-1" style={{ color: '#E63946' }}>
                    {errors.stok}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: '#374151' }}>
                  Satuan <span style={{ color: '#E63946' }}>*</span>
                </label>
                <select
                  value={form.satuan}
                  onChange={(e) => setForm({ ...form, satuan: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 transition-shadow"
                  style={{ borderColor: errors.satuan ? '#E63946' : '#E5E7EB', color: '#1F2937' }}
                >
                  {satuanOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Foto URL */}
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: '#374151' }}>
                URL Foto Barang
              </label>
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <ImageIcon
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2"
                    style={{ color: '#9CA3AF' }}
                  />
                  <input
                    type="url"
                    value={form.foto}
                    onChange={(e) => setForm({ ...form, foto: e.target.value })}
                    placeholder="https://..."
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 transition-shadow"
                    style={{ borderColor: '#E5E7EB', color: '#1F2937' }}
                  />
                </div>
                {form.foto && (
                  <img
                    src={form.foto}
                    alt="preview"
                    className="w-11 h-11 rounded-xl object-cover border flex-shrink-0"
                    style={{ borderColor: '#E5E7EB' }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                )}
              </div>
            </div>

            {/* Submit */}
            <div
              className="flex gap-3 pt-2 border-t"
              style={{ borderColor: '#E5E7EB' }}
            >
              <button
                type="button"
                onClick={onBack}
                className="flex-1 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors hover:bg-gray-50"
                style={{ borderColor: '#E5E7EB', color: '#6B7280' }}
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
                style={{ backgroundColor: '#2A9D8F' }}
              >
                <Save size={15} />
                {loading ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Tambah Barang'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
