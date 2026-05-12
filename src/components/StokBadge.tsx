interface StokBadgeProps {
  stok: number;
}

export default function StokBadge({ stok }: StokBadgeProps) {
  if (stok === 0) {
    return (
      <span
        className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold text-white"
        style={{ backgroundColor: '#E63946' }}
      >
        Stok Habis
      </span>
    );
  }
  if (stok < 20) {
    return (
      <span
        className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold text-white"
        style={{ backgroundColor: '#F4A261' }}
      >
        Stok Menipis
      </span>
    );
  }
  return (
    <span
      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold"
      style={{ backgroundColor: '#D1FAE5', color: '#065F46' }}
    >
      Stok Aman
    </span>
  );
}
