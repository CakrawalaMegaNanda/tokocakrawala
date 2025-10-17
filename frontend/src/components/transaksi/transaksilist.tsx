import React, { useState, useEffect } from 'react';
import { Transaksi } from '../../types';
import { transaksiAPI } from '../../services/api';
import TransaksiForm from './transaksiform';
import TransaksiItem from './transaksiitem';

const TransaksiList: React.FC = () => {
  const [transaksi, setTransaksi] = useState<Transaksi[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTransaksi, setEditingTransaksi] = useState<Transaksi | null>(null);
  const [filterStartDate, setFilterStartDate] = useState('');
  const [filterEndDate, setFilterEndDate] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadTransaksi();
  }, []);

  const loadTransaksi = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await transaksiAPI.getAll();
      setTransaksi(response.data);
    } catch (error: any) {
      console.error('Error loading transaksi:', error);
      setError('Gagal memuat data transaksi');
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = async () => {
    if (!filterStartDate || !filterEndDate) {
      alert('Harap pilih tanggal mulai dan tanggal akhir');
      return;
    }

    try {
      const response = await transaksiAPI.getByDate(filterStartDate, filterEndDate);
      setTransaksi(response.data);
    } catch (error) {
      console.error('Error filtering transaksi:', error);
    }
  };

  const handleCreate = () => {
    setEditingTransaksi(null);
    setShowForm(true);
  };

  const handleEdit = (transaksi: Transaksi) => {
    setEditingTransaksi(transaksi);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus transaksi ini?')) {
      try {
        await transaksiAPI.delete(id);
        loadTransaksi();
      } catch (error: any) {
        console.error('Error deleting transaksi:', error);
        alert('Gagal menghapus transaksi');
      }
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingTransaksi(null);
  };

  const handleFormSubmit = () => {
    loadTransaksi();
    handleFormClose();
  };

  const handlePrint = () => {
    window.print();
  };

  const totalPendapatan = transaksi.reduce((sum, item) => sum + item.total_harga, 0);
  const totalItems = transaksi.reduce((sum, item) => sum + item.jumlah, 0);
  const todayTransactions = transaksi.filter(item => 
    new Date(item.tanggal).toDateString() === new Date().toDateString()
  ).length;

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loading}>
          <div style={styles.spinner}></div>
          <p>Memuat data transaksi...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Header Section */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>💳 Manajemen Transaksi</h1>
          <p style={styles.subtitle}>Kelola penjualan dan riwayat transaksi</p>
        </div>
        <button style={styles.addButton} onClick={handleCreate}>
          <span style={styles.addIcon}>+</span>
          Buat Transaksi
        </button>
      </div>

      {/* Quick Stats */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statIcon}>📊</div>
          <div style={styles.statContent}>
            <h3 style={styles.statLabel}>Total Transaksi</h3>
            <p style={styles.statValue}>{transaksi.length}</p>
          </div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statIcon}>💰</div>
          <div style={styles.statContent}>
            <h3 style={styles.statLabel}>Total Pendapatan</h3>
            <p style={styles.statValue}>Rp {totalPendapatan.toLocaleString('id-ID')}</p>
          </div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statIcon}>📦</div>
          <div style={styles.statContent}>
            <h3 style={styles.statLabel}>Total Item Terjual</h3>
            <p style={styles.statValue}>{totalItems}</p>
          </div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statIcon}>🆕</div>
          <div style={styles.statContent}>
            <h3 style={styles.statLabel}>Hari Ini</h3>
            <p style={styles.statValue}>{todayTransactions}</p>
          </div>
        </div>
      </div>

      {/* Filter and Actions */}
      <div style={styles.actionsSection}>
        <div style={styles.filterGroup}>
          <div style={styles.filterItem}>
            <label style={styles.filterLabel}>Dari Tanggal</label>
            <input
              type="date"
              value={filterStartDate}
              onChange={(e) => setFilterStartDate(e.target.value)}
              style={styles.filterInput}
            />
          </div>
          <div style={styles.filterItem}>
            <label style={styles.filterLabel}>Sampai Tanggal</label>
            <input
              type="date"
              value={filterEndDate}
              onChange={(e) => setFilterEndDate(e.target.value)}
              style={styles.filterInput}
            />
          </div>
          <button style={styles.filterButton} onClick={handleFilter}>
            🔍 Terapkan Filter
          </button>
          <button style={styles.resetButton} onClick={loadTransaksi}>
            🔄 Tampilkan Semua
          </button>
        </div>
        <div style={styles.actionButtons}>
          <button style={styles.actionButton} onClick={handlePrint}>
            <span>🖨️</span>
            Cetak Laporan
          </button>
          <button style={styles.actionButton}>
            <span>📥</span>
            Export Data
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div style={styles.error}>
          <span style={styles.errorIcon}>⚠️</span>
          {error}
          <button style={styles.retryButton} onClick={loadTransaksi}>
            Coba Lagi
          </button>
        </div>
      )}

      {/* Content */}
      <div style={styles.content}>
        {transaksi.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>💳</div>
            <h3>Belum ada data transaksi</h3>
            <p>Mulai dengan membuat transaksi pertama Anda</p>
            <button style={styles.addButton} onClick={handleCreate}>
              + Buat Transaksi Pertama
            </button>
          </div>
        ) : (
          <div style={styles.tableContainer}>
            <div style={styles.tableHeader}>
              <span>Menampilkan {transaksi.length} transaksi</span>
              <span>Total: Rp {totalPendapatan.toLocaleString('id-ID')}</span>
            </div>
            <div style={styles.table}>
              <div style={styles.tableHead}>
                <div style={styles.tableRow}>
                  <div style={styles.th}>ID</div>
                  <div style={styles.th}>Tanggal</div>
                  <div style={styles.th}>Pembeli</div>
                  <div style={styles.th}>Barang</div>
                  <div style={styles.th}>Qty</div>
                  <div style={styles.th}>Total</div>
                  <div style={styles.th}>Status</div>
                  <div style={styles.th}>Aksi</div>
                </div>
              </div>
              <div style={styles.tableBody}>
                {transaksi.map((item) => (
                  <TransaksiItem
                    key={item.id_transaksi}
                    transaksi={item}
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
        <TransaksiForm
          transaksi={editingTransaksi}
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
    alignItems: 'flex-end',
    marginBottom: '1.5rem',
    flexWrap: 'wrap' as const,
    gap: '1rem',
  },
  filterGroup: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '1rem',
    flexWrap: 'wrap' as const,
  },
  filterItem: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.5rem',
  },
  filterLabel: {
    fontSize: '0.8rem',
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '600',
  },
  filterInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '8px',
    padding: '0.5rem',
    color: 'white',
    fontSize: '0.9rem',
    backdropFilter: 'blur(10px)',
  },
  filterButton: {
    backgroundColor: 'rgba(59, 130, 246, 0.8)',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '0.8rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    height: 'fit-content',
  },
  resetButton: {
    backgroundColor: 'rgba(107, 114, 128, 0.8)',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '0.8rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    height: 'fit-content',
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
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  table: {
    width: '100%',
    minWidth: '1000px',
  },
  tableHead: {
    backgroundColor: '#f1f5f9',
  },
  tableRow: {
    display: 'grid',
    gridTemplateColumns: '80px 120px 1fr 1fr 80px 120px 100px 150px',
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
const addTransaksiStyles = () => {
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
    
    .filter-button:hover {
      background-color: rgba(59, 130, 246, 1) !important;
    }
    
    .reset-button:hover {
      background-color: rgba(107, 114, 128, 1) !important;
    }
    
    .filter-input:focus {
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
      
      .filter-group {
        flex-direction: column;
        align-items: stretch;
      }
      
      .table-row {
        grid-template-columns: 60px 100px 1fr 1fr 60px 100px 80px 120px !important;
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
        grid-template-columns: 50px 80px 1fr 1fr 50px 80px 70px 100px !important;
        font-size: 0.8rem;
      }
    }
  `;
  document.head.appendChild(style);
};

addTransaksiStyles();

export default TransaksiList;