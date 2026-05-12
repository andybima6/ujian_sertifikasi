import { Snowflake, LayoutDashboard, Tags, HelpCircle } from 'lucide-react';

type Page = 'dashboard' | 'kategori' | 'bantuan';

interface NavbarProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

export default function Navbar({ activePage, onNavigate }: NavbarProps) {
  const navItems: { id: Page; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'kategori', label: 'Kategori', icon: <Tags size={18} /> },
    { id: 'bantuan', label: 'Bantuan', icon: <HelpCircle size={18} /> },
  ];

  return (
    <nav style={{ backgroundColor: '#00B4D8' }} className="shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2 text-white font-bold text-xl hover:opacity-90 transition-opacity"
          >
            <div className="bg-white/20 p-1.5 rounded-lg">
              <Snowflake size={22} className="text-white" />
            </div>
            <span className="tracking-wide">Frozeria</span>
          </button>

          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                  activePage === item.id
                    ? 'bg-white/25 text-white shadow-sm'
                    : 'text-white/80 hover:bg-white/15 hover:text-white'
                }`}
              >
                {item.icon}
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
