import React, { useState, useEffect } from 'react';
import { Pembeli } from '../../types';
import { pembeliAPI } from '../../services/api';
import PembeliForm from './pembeliform';
import PembeliItem from './pembeliitem';

const PembeliList: React.FC = () => {
  const [pembeli, setPembeli] = useState<Pembeli[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingPembeli, setEditingPembeli] = useState<Pembeli | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadPembeli();
  }, []);

  const loadPembeli = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await pembeliAPI.getAll();
      setPembeli(response.data);
    } catch (error: any) {
      console.error('Error loading pembeli:', error);
      setError('Gagal memuat data pembeli');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      loadPembeli();
      return;
    }

    try {
      const response = await pembeliAPI.search(searchTerm);
      setPembeli(response.data);
    } catch (error) {
      console.error('Error searching pembeli:', error);
    }
  };

  const filteredPembeli = pembeli.filter(item =>
    item.nama_pembeli.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.alamat.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreate = () => {
    setEditingPembeli(null);
    setShowForm(true);
  };

  const handleEdit = (pembeli: Pembeli) => {
    setEditingPembeli(pembeli);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus pembeli ini?')) {
      try {
        await pembeliAPI.delete(id);
        loadPembeli();
      } catch (error: any) {
        console.error('Error deleting pembeli:', error);
        alert('Gagal menghapus pembeli');
      }
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingPembeli(null);
  };

  const handleFormSubmit = () => {
    loadPembeli();
    handleFormClose();
  };

  const totalPembeli = pembeli.length;
  const recentPembeli = pembeli.slice(0, 5).length;

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loading}>
          <div style={styles.spinner}></div>
          <p>Memuat data pembeli...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Header Section */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>👥 Manajemen Pembeli</h1>
          <p style={styles.subtitle}>Kelola data pelanggan dan informasi kontak</p>
        </div>
        <button style={styles.addButton} onClick={handleCreate}>
          <span style={styles.addIcon}>+</span>
          Tambah Pembeli
        </button>
      </div>

      {/* Quick Stats */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statIcon}>👥</div>
          <div style={styles.statContent}>
            <h3 style={styles.statLabel}>Total Pembeli</h3>
            <p style={styles.statValue}>{totalPembeli}</p>
          </div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statIcon}>🆕</div>
          <div style={styles.statContent}>
            <h3 style={styles.statLabel}>Pembeli Baru</h3>
            <p style={styles.statValue}>{recentPembeli}</p>
          </div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statIcon}>📈</div>
          <div style={styles.statContent}>
            <h3 style={styles.statLabel}>Growth</h3>
            <p style={styles.statValue}>+15%</p>
          </div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statIcon}>⭐</div>
          <div style={styles.statContent}>
            <h3 style={styles.statLabel}>Active</h3>
            <p style={styles.statValue}>{totalPembeli}</p>
          </div>
        </div>
      </div>

      {/* Search and Actions */}
      <div style={styles.actionsSection}>
        <div style={styles.searchBox}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="Cari nama atau alamat pembeli..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            style={styles.searchInput}
          />
          <button style={styles.searchButton} onClick={handleSearch}>
            Cari
          </button>
        </div>
        <div style={styles.actionButtons}>
          <button style={styles.actionButton} onClick={loadPembeli}>
            <span>🔄</span>
            Refresh
          </button>
          <button style={styles.actionButton}>
            <span>📋</span>
            Export
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div style={styles.error}>
          <span style={styles.errorIcon}>⚠️</span>
          {error}
          <button style={styles.retryButton} onClick={loadPembeli}>
            Coba Lagi
          </button>
        </div>
      )}

      {/* Content */}
      <div style={styles.content}>
        {filteredPembeli.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>👥</div>
            <h3>Belum ada data pembeli</h3>
            <p>Mulai dengan menambahkan pembeli pertama Anda</p>
            <button style={styles.addButton} onClick={handleCreate}>
              + Tambah Pembeli Pertama
            </button>
          </div>
        ) : (
          <div style={styles.tableContainer}>
            <div style={styles.tableHeader}>
              <span>Menampilkan {filteredPembeli.length} dari {pembeli.length} pembeli</span>
            </div>
            <div style={styles.table}>
              <div style={styles.tableHead}>
                <div style={styles.tableRow}>
                  <div style={styles.th}>ID</div>
                  <div style={styles.th}>Nama Pembeli</div>
                  <div style={styles.th}>Alamat</div>
                  <div style={styles.th}>Member Sejak</div>
                  <div style={styles.th}>Status</div>
                  <div style={styles.th}>Aksi</div>
                </div>
              </div>
              <div style={styles.tableBody}>
                {filteredPembeli.map((item) => (
                  <PembeliItem
                    key={item.id_pembeli}
                    pembeli={item}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal Form */}
      {showForm && (
        <PembeliForm
          pembeli={editingPembeli}
          onSubmit={handleFormSubmit}
          onClose={handleFormClose}
        />
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '1.5rem',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '2rem',
    flexWrap: 'wrap' as const,
    gap: '1rem',
  },
  title: {
    fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
    fontWeight: 'bold',
    color: 'white',
    margin: 0,
    textShadow: '0 2px 4px rgba(0,0,0,0.3)',
  },
  subtitle: {
    fontSize: 'clamp(1rem, 2vw, 1.2rem)',
    color: 'rgba(255,255,255,0.8)',
    margin: '0.5rem 0 0 0',
  },
  addButton: {
    backgroundColor: 'rgba(34, 197, 94, 0.9)',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '12px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(10px)',
  },
  addIcon: {
    fontSize: '1.2rem',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
  statCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '16px',
    padding: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    transition: 'all 0.3s ease',
  },
  statIcon: {
    fontSize: '2rem',
    padding: '0.75rem',
    borderRadius: '12px',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    flexShrink: 0,
  },
  statContent: {
    flex: 1,
  },
  statLabel: {
    fontSize: '0.9rem',
    color: 'rgba(255, 255, 255, 0.8)',
    margin: '0 0 0.5rem 0',
    fontWeight: '600',
  },
  statValue: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: 'white',
    margin: 0,
  },
  actionsSection: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
    flexWrap: 'wrap' as const,
    gap: '1rem',
  },
  searchBox: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '12px',
    padding: '0.5rem',
    flex: 1,
    maxWidth: '500px',
  },
  searchIcon: {
    fontSize: '1rem',
    margin: '0 0.5rem',
    color: 'rgba(255, 255, 255, 0.7)',
  },
  searchInput: {
    backgroundColor: 'transparent',
    border: 'none',
    color: 'white',
    fontSize: '0.9rem',
    width: '100%',
    outline: 'none',
    flex: 1,
  },
  searchButton: {
    backgroundColor: 'rgba(59, 130, 246, 0.8)',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '0.8rem',
    fontWeight: '600',
    marginLeft: '0.5rem',
  },
  actionButtons: {
    display: 'flex',
    gap: '0.75rem',
  },
  actionButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    color: 'white',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '0.8rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(10px)',
  },
  error: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    color: '#fecaca',
    padding: '1rem 1.5rem',
    borderRadius: '12px',
    marginBottom: '1.5rem',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    backdropFilter: 'blur(10px)',
  },
  errorIcon: {
    fontSize: '1.2rem',
  },
  retryButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.3)',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.8rem',
    marginLeft: 'auto',
  },
  content: {
    backgroundColor: 'white',
    borderRadius: '20px',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
    overflow: 'hidden',
  },
  emptyState: {
    padding: '4rem 2rem',
    textAlign: 'center' as const,
    color: '#6b7280',
  },
  emptyIcon: {
    fontSize: '4rem',
    marginBottom: '1rem',
    opacity: 0.5,
  },
  tableContainer: {
    overflowX: 'auto' as const,
  },
  tableHeader: {
    padding: '1.5rem 1.5rem 1rem 1.5rem',
    backgroundColor: '#f8fafc',
    borderBottom: '1px solid #e2e8f0',
    color: '#64748b',
    fontSize: '0.9rem',
  },
  table: {
    width: '100%',
    minWidth: '800px',
  },
  tableHead: {
    backgroundColor: '#f1f5f9',
  },
  tableRow: {
    display: 'grid',
    gridTemplateColumns: '80px 1fr 2fr 150px 120px 150px',
    gap: '1rem',
    padding: '1rem 1.5rem',
    borderBottom: '1px solid #e2e8f0',
  },
  th: {
    fontWeight: 'bold',
    color: '#374151',
    fontSize: '0.8rem',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
  },
  tableBody: {
    backgroundColor: 'white',
  },
  loading: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4rem 2rem',
    color: 'rgba(255, 255, 255, 0.8)',
  },
  spinner: {
    border: '4px solid rgba(255, 255, 255, 0.3)',
    borderTop: '4px solid white',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    animation: 'spin 1s linear infinite',
    marginBottom: '1rem',
  },
};

// Add animations
const addPembeliStyles = () => {
  const style = document.createElement('style');
  style.textContent = `
    .add-button:hover {
      background-color: rgba(34, 197, 94, 1) !important;
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(34, 197, 94, 0.3);
    }
    
    .stat-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
    }
    
    .action-button:hover {
      background-color: rgba(255, 255, 255, 0.2) !important;
      transform: translateY(-1px);
    }
    
    .search-button:hover {
      background-color: rgba(59, 130, 246, 1) !important;
    }
    
    .search-box:focus-within {
      border-color: rgba(255, 255, 255, 0.4) !important;
      box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.1);
    }
    
    @media (max-width: 768px) {
      .stats-grid {
        grid-template-columns: 1fr 1fr;
      }
      
      .actions-section {
        flex-direction: column;
        align-items: stretch;
      }
      
      .search-box {
        max-width: none !important;
      }
      
      .table-row {
        grid-template-columns: 60px 1fr 1fr 120px 100px 120px !important;
        gap: 0.5rem !important;
        padding: 0.75rem 1rem !important;
      }
    }
    
    @media (max-width: 480px) {
      .stats-grid {
        grid-template-columns: 1fr;
      }
      
      .header {
        flex-direction: column;
        align-items: stretch;
      }
      
      .table-row {
        grid-template-columns: 50px 1fr 1fr 100px 80px 100px !important;
        font-size: 0.8rem;
      }
    }
  `;
  document.head.appendChild(style);
};

addPembeliStyles();

export default PembeliList;