import { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import DetailBarang from './pages/DetailBarang';
import FormBarang from './pages/FormBarang';
import Kategori from './pages/Kategori';
import Bantuan from './pages/Bantuan';

type TopPage = 'dashboard' | 'kategori' | 'bantuan';
type SubView =
  | { type: 'dashboard-list' }
  | { type: 'detail'; id: string }
  | { type: 'form'; id?: string };

export default function App() {
  const [topPage, setTopPage] = useState<TopPage>('dashboard');
  const [subView, setSubView] = useState<SubView>({ type: 'dashboard-list' });

  const handleTopNav = (page: TopPage) => {
    setTopPage(page);
    setSubView({ type: 'dashboard-list' });
  };

  const handleNavigateToDetail = (id: string) => {
    setSubView({ type: 'detail', id });
  };

  const handleNavigateToForm = (id?: string) => {
    setSubView({ type: 'form', id });
  };

  const handleBack = () => {
    setSubView({ type: 'dashboard-list' });
  };

  const renderContent = () => {
    if (topPage === 'kategori') return <Kategori />;
    if (topPage === 'bantuan') return <Bantuan />;

    if (subView.type === 'detail') {
      return (
        <DetailBarang
          id={subView.id}
          onBack={handleBack}
          onEdit={(id) => setSubView({ type: 'form', id })}
          onDeleted={handleBack}
        />
      );
    }

    if (subView.type === 'form') {
      return (
        <FormBarang
          id={subView.id}
          onBack={handleBack}
          onSaved={handleBack}
        />
      );
    }

    return (
      <Dashboard
        onNavigateToDetail={handleNavigateToDetail}
        onNavigateToForm={handleNavigateToForm}
      />
    );
  };

  const activeNavPage: TopPage =
    topPage === 'kategori' || topPage === 'bantuan' ? topPage : 'dashboard';

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F9FAFB' }}>
      <Navbar activePage={activeNavPage} onNavigate={handleTopNav} />
      <main>{renderContent()}</main>
    </div>
  );
}
