import React, { useState } from 'react';
import Navbar from './components/layout/navbar';
import Dashboard from './components/dashboard/dashboard';
import BarangList from './components/barang/baranglist';
import PembeliList from './components/pembeli/pembelilist';
import TransaksiList from './components/transaksi/transaksilist';
import ErrorBoundary from './components/errorboundary';
import './index.css';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'barang':
        return <BarangList />;
      case 'pembeli':
        return <PembeliList />;
      case 'transaksi':
        return <TransaksiList />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <ErrorBoundary>
      <div style={styles.app}>
        <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
        <main style={styles.main}>
          {renderContent()}
        </main>
      </div>
    </ErrorBoundary>
  );
};

const styles = {
  app: {
    minHeight: '100vh',
    backgroundColor: '#f8f9fa',
  },
  main: {
    minHeight: 'calc(100vh - 80px)',
  },
};

export default App;