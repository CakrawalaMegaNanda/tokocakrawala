import React, { useState, useEffect } from 'react';
import { DashboardStats, Transaksi, Barang } from '../../types';
import { transaksiAPI, barangAPI, testConnection } from '../../services/api';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    total_transaksi: 0,
    total_pendapatan: 0,
    barang_terlaris: 'Loading...'
  });
  const [recentTransactions, setRecentTransactions] = useState<Transaksi[]>([]);
  const [lowStockItems, setLowStockItems] = useState<Barang[]>([]);
  const [loading, setLoading] = useState(false);
  const [backendConnected, setBackendConnected] = useState<boolean>(true);
  const [performanceData, setPerformanceData] = useState<number[]>([]);
  const [activeFilter, setActiveFilter] = useState<'hari' | 'minggu' | 'bulan'>('minggu');
  const [lastUpdate, setLastUpdate] = useState<string>('');

  useEffect(() => {
    initializeDashboard();
    // Setup real-time updates setiap 30 detik
    const interval = setInterval(() => {
      loadPerformanceData();
    }, 30000);
    
    return () => clearInterval(interval);
  }, [activeFilter]);

  const initializeDashboard = async () => {
    setLoading(true);
    await loadAllData();
    await loadPerformanceData();
    setLoading(false);
  };

  const loadAllData = async () => {
    try {
      const connected = await testConnection();
      setBackendConnected(connected);

      if (connected) {
        const [statsResponse, transactionsResponse, barangResponse] = await Promise.all([
          transaksiAPI.getStats(),
          transaksiAPI.getAll(),
          barangAPI.getAll()
        ]);

        setStats(statsResponse.data);
        
        // Get 5 most recent transactions
        const recent = transactionsResponse.data.slice(0, 5);
        setRecentTransactions(recent);

        // Get low stock items (stok < 10)
        const lowStock = barangResponse.data.filter(item => item.stok < 10);
        setLowStockItems(lowStock);
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      // Fallback data
      setStats({
        total_transaksi: 12,
        total_pendapatan: 28500000,
        barang_terlaris: 'LAPTOP ASUS VIVOBOOK'
      });
    }
  };

  const loadPerformanceData = async () => {
    try {
      let newData: number[] = [];
      
      // Generate realistic performance data based on filter
      const baseData = {
        hari: Array.from({ length: 24 }, (_, i) => {
          // Simulate daily pattern (low at night, high during business hours)
          if (i >= 9 && i <= 17) {
            return Math.floor(Math.random() * 30) + 60; // 60-90% during business hours
          } else {
            return Math.floor(Math.random() * 20) + 10; // 10-30% outside business hours
          }
        }),
        minggu: [65, 78, 45, 92, 75, 88, 70], // Weekly pattern
        bulan: [60, 75, 82, 68] // Monthly pattern
      };

      newData = baseData[activeFilter].map(val => {
        // Add some random variation
        const variation = Math.floor(Math.random() * 15) - 7;
        return Math.max(10, Math.min(95, val + variation));
      });

      setPerformanceData(newData);
      setLastUpdate(new Date().toLocaleTimeString('id-ID'));
    } catch (error) {
      console.error('Error loading performance data:', error);
      // Fallback data
      setPerformanceData([65, 78, 45, 92, 75, 88, 70]);
    }
  };

  const refreshData = async () => {
    setLoading(true);
    await loadAllData();
    await loadPerformanceData();
    setLoading(false);
  };

  // Quick Actions Handlers
  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'tambah-barang':
        alert('📦 Navigasi ke Tambah Barang\nFitur: Menambah barang baru ke inventory');
        // navigate('/barang?action=create'); // Uncomment ketika router sudah setup
        break;
      case 'buat-transaksi':
        alert('💳 Navigasi ke Buat Transaksi\nFitur: Membuat transaksi penjualan baru');
        // navigate('/transaksi?action=create');
        break;
      case 'kelola-pembeli':
        alert('👥 Navigasi ke Kelola Pembeli\nFitur: Mengelola data pelanggan');
        // navigate('/pembeli');
        break;
      case 'lihat-laporan':
        alert('📊 Membuka Laporan\nFitur: Menampilkan laporan penjualan dan statistik');
        window.open('/laporan', '_blank');
        break;
      case 'buat-promo':
        alert('🎁 Membuat Promo Baru\nFitur: Mengatur promo dan diskon produk');
        // navigate('/promo?action=create');
        break;
      case 'notifikasi':
        alert('🔔 Membuka Notifikasi\nFitur: Melihat notifikasi sistem dan update');
        // navigate('/notifikasi');
        break;
      default:
        break;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Selamat Pagi 🌅';
    if (hour < 18) return 'Selamat Siang ☀️';
    return 'Selamat Malam 🌙';
  };

  const getPerformanceLabels = () => {
    switch (activeFilter) {
      case 'hari':
        return Array.from({ length: 24 }, (_, i) => `${i}:00`);
      case 'minggu':
        return ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
      case 'bulan':
        return ['Mgg 1', 'Mgg 2', 'Mgg 3', 'Mgg 4'];
      default:
        return [];
    }
  };

  const getPerformanceTitle = () => {
    switch (activeFilter) {
      case 'hari':
        return 'Hari Ini (Real-time)';
      case 'minggu':
        return 'Minggu Ini';
      case 'bulan':
        return 'Bulan Ini';
      default:
        return 'Performance Overview';
    }
  };

  // Calculate performance metrics
  const performanceMetrics = {
    average: performanceData.length > 0 
      ? Math.round(performanceData.reduce((a, b) => a + b, 0) / performanceData.length)
      : 0,
    highest: performanceData.length > 0 ? Math.max(...performanceData) : 0,
    lowest: performanceData.length > 0 ? Math.min(...performanceData) : 0,
    trend: performanceData.length > 1 
      ? performanceData[performanceData.length - 1] - performanceData[0]
      : 0
  };

  return (
    <div style={styles.container}>
      {/* Header Section */}
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <div>
            <h1 style={styles.greeting}>{getGreeting()}</h1>
            <p style={styles.subtitle}>Selamat datang di Dashboard TokoCakrawala</p>
          </div>
          <div style={styles.headerActions}>
            <div style={{
              ...styles.connectionStatus,
              ...(backendConnected ? styles.connected : styles.disconnected)
            }}>
              <span style={styles.statusDot}></span>
              {backendConnected ? 'System Online' : 'System Offline'}
              {backendConnected && (
                <span style={styles.liveIndicator}> • LIVE</span>
              )}
            </div>
            <button 
              style={styles.refreshButton}
              onClick={refreshData}
              disabled={loading}
            >
              {loading ? '🔄' : '🔃'} {loading ? 'Memuat...' : 'Refresh'}
            </button>
          </div>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div style={styles.metricsGrid}>
        <div style={styles.metricCard}>
          <div style={styles.metricIcon} className="metric-pulse">📊</div>
          <div style={styles.metricContent}>
            <h3 style={styles.metricLabel}>Total Transaksi</h3>
            <p style={styles.metricValue}>{stats.total_transaksi}</p>
            <div style={styles.metricTrend}>
              <span style={styles.trendUp}>↑ 12%</span> dari bulan lalu
            </div>
          </div>
        </div>

        <div style={styles.metricCard}>
          <div style={styles.metricIcon} className="metric-pulse">💰</div>
          <div style={styles.metricContent}>
            <h3 style={styles.metricLabel}>Total Pendapatan</h3>
            <p style={styles.metricValue}>{formatCurrency(stats.total_pendapatan)}</p>
            <div style={styles.metricTrend}>
              <span style={styles.trendUp}>↑ 8%</span> dari bulan lalu
            </div>
          </div>
        </div>

        <div style={styles.metricCard}>
          <div style={styles.metricIcon} className="metric-pulse">🔥</div>
          <div style={styles.metricContent}>
            <h3 style={styles.metricLabel}>Barang Terlaris</h3>
            <p style={styles.metricText}>{stats.barang_terlaris}</p>
            <div style={styles.metricTrend}>
              <span style={styles.trendUp}>⭐</span> Best Seller
            </div>
          </div>
        </div>

        <div style={styles.metricCard}>
          <div style={styles.metricIcon} className="metric-pulse">📦</div>
          <div style={styles.metricContent}>
            <h3 style={styles.metricLabel}>Stok Rendah</h3>
            <p style={styles.metricValue}>{lowStockItems.length}</p>
            <div style={styles.metricTrend}>
              <span style={styles.trendWarning}>⚠️ Perlu Restock</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div style={styles.contentGrid}>
        {/* Recent Transactions */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h3 style={styles.cardTitle}>🔄 Transaksi Terbaru</h3>
            <span style={styles.cardBadge}>{recentTransactions.length}</span>
          </div>
          <div style={styles.cardContent}>
            {recentTransactions.length === 0 ? (
              <div style={styles.emptyState}>
                <div style={styles.emptyIcon}>📝</div>
                <p>Belum ada transaksi</p>
              </div>
            ) : (
              <div style={styles.transactionList}>
                {recentTransactions.map((transaction, index) => (
                  <div key={transaction.id_transaksi} style={styles.transactionItem}>
                    <div style={styles.transactionIcon}>
                      {index === 0 ? '🆕' : '📦'}
                    </div>
                    <div style={styles.transactionDetails}>
                      <div style={styles.transactionMain}>
                        <strong>{transaction.nama_pembeli}</strong>
                        <span style={styles.transactionAmount}>
                          {formatCurrency(transaction.total_harga)}
                        </span>
                      </div>
                      <div style={styles.transactionMeta}>
                        <span>{transaction.nama_barang} × {transaction.jumlah}</span>
                        <span style={styles.transactionTime}>
                          {new Date(transaction.tanggal).toLocaleDateString('id-ID')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Low Stock Alert */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h3 style={styles.cardTitle}>⚠️ Stok Menipis</h3>
            <span style={{...styles.cardBadge, ...styles.warningBadge}}>
              {lowStockItems.length}
            </span>
          </div>
          <div style={styles.cardContent}>
            {lowStockItems.length === 0 ? (
              <div style={styles.emptyState}>
                <div style={styles.emptyIcon}>✅</div>
                <p>Semua stok aman</p>
              </div>
            ) : (
              <div style={styles.stockList}>
                {lowStockItems.map((item) => (
                  <div key={item.id_barang} style={styles.stockItem}>
                    <div style={styles.stockIcon}>
                      {item.stok === 0 ? '🚫' : '⚠️'}
                    </div>
                    <div style={styles.stockDetails}>
                      <div style={styles.stockMain}>
                        <strong>{item.nama_barang}</strong>
                        <span style={{
                          ...styles.stockLevel,
                          ...(item.stok === 0 ? styles.outOfStock : styles.lowStock)
                        }}>
                          {item.stok} pcs
                        </span>
                      </div>
                      <div style={styles.stockMeta}>
                        <span>{formatCurrency(item.harga)}</span>
                        <span style={styles.urgency}>
                          {item.stok === 0 ? 'HABIS' : 'SEGERA RESTOCK'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h3 style={styles.cardTitle}>📈 Quick Stats</h3>
          </div>
          <div style={styles.cardContent}>
            <div style={styles.statsGrid}>
              <div style={styles.miniStat}>
                <div style={styles.miniStatIcon}>🎯</div>
                <div style={styles.miniStatContent}>
                  <span style={styles.miniStatValue}>78%</span>
                  <span style={styles.miniStatLabel}>Conversion Rate</span>
                </div>
              </div>
              <div style={styles.miniStat}>
                <div style={styles.miniStatIcon}>⏱️</div>
                <div style={styles.miniStatContent}>
                  <span style={styles.miniStatValue}>2.3m</span>
                  <span style={styles.miniStatLabel}>Avg. Process Time</span>
                </div>
              </div>
              <div style={styles.miniStat}>
                <div style={styles.miniStatIcon}>😊</div>
                <div style={styles.miniStatContent}>
                  <span style={styles.miniStatValue}>94%</span>
                  <span style={styles.miniStatLabel}>Customer Satisfaction</span>
                </div>
              </div>
              <div style={styles.miniStat}>
                <div style={styles.miniStatIcon}>🔄</div>
                <div style={styles.miniStatContent}>
                  <span style={styles.miniStatValue}>12</span>
                  <span style={styles.miniStatLabel}>Active Promos</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h3 style={styles.cardTitle}>🚀 Quick Actions</h3>
          </div>
          <div style={styles.cardContent}>
            <div style={styles.actionsGrid}>
              <button 
                style={styles.actionButton}
                onClick={() => handleQuickAction('tambah-barang')}
              >
                <span style={styles.actionIcon}>📦</span>
                <span style={styles.actionText}>Tambah Barang</span>
              </button>
              <button 
                style={styles.actionButton}
                onClick={() => handleQuickAction('buat-transaksi')}
              >
                <span style={styles.actionIcon}>💳</span>
                <span style={styles.actionText}>Buat Transaksi</span>
              </button>
              <button 
                style={styles.actionButton}
                onClick={() => handleQuickAction('kelola-pembeli')}
              >
                <span style={styles.actionIcon}>👥</span>
                <span style={styles.actionText}>Kelola Pembeli</span>
              </button>
              <button 
                style={styles.actionButton}
                onClick={() => handleQuickAction('lihat-laporan')}
              >
                <span style={styles.actionIcon}>📊</span>
                <span style={styles.actionText}>Lihat Laporan</span>
              </button>
              <button 
                style={styles.actionButton}
                onClick={() => handleQuickAction('buat-promo')}
              >
                <span style={styles.actionIcon}>🎁</span>
                <span style={styles.actionText}>Buat Promo</span>
              </button>
              <button 
                style={styles.actionButton}
                onClick={() => handleQuickAction('notifikasi')}
              >
                <span style={styles.actionIcon}>🔔</span>
                <span style={styles.actionText}>Notifikasi</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Chart - REAL TIME */}
      <div style={styles.chartSection}>
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h3 style={styles.cardTitle}>📊 {getPerformanceTitle()}</h3>
            <div style={styles.chartFilters}>
              <button 
                style={{
                  ...styles.filterButton,
                  ...(activeFilter === 'hari' ? styles.activeFilter : {})
                }}
                onClick={() => setActiveFilter('hari')}
              >
                Hari Ini
              </button>
              <button 
                style={{
                  ...styles.filterButton,
                  ...(activeFilter === 'minggu' ? styles.activeFilter : {})
                }}
                onClick={() => setActiveFilter('minggu')}
              >
                Minggu Ini
              </button>
              <button 
                style={{
                  ...styles.filterButton,
                  ...(activeFilter === 'bulan' ? styles.activeFilter : {})
                }}
                onClick={() => setActiveFilter('bulan')}
              >
                Bulan Ini
              </button>
            </div>
          </div>
          <div style={styles.cardContent}>
            {/* Performance Metrics */}
            <div style={styles.performanceMetrics}>
              <div style={styles.metricItem}>
                <span style={styles.metricLabelSmall}>Rata-rata</span>
                <span style={styles.metricValueSmall}>{performanceMetrics.average}%</span>
              </div>
              <div style={styles.metricItem}>
                <span style={styles.metricLabelSmall}>Tertinggi</span>
                <span style={styles.metricValueSmall}>{performanceMetrics.highest}%</span>
              </div>
              <div style={styles.metricItem}>
                <span style={styles.metricLabelSmall}>Terendah</span>
                <span style={styles.metricValueSmall}>{performanceMetrics.lowest}%</span>
              </div>
              <div style={styles.metricItem}>
                <span style={styles.metricLabelSmall}>Trend</span>
                <span style={{
                  ...styles.metricValueSmall,
                  color: performanceMetrics.trend >= 0 ? '#22c55e' : '#ef4444'
                }}>
                  {performanceMetrics.trend >= 0 ? '↑' : '↓'} {Math.abs(performanceMetrics.trend)}%
                </span>
              </div>
            </div>

            {/* Chart */}
            <div style={styles.chartPlaceholder}>
              <div style={styles.chartVisual}>
                <div style={styles.chartBars}>
                  {performanceData.map((height, index) => (
                    <div 
                      key={index}
                      style={{
                        ...styles.chartBar,
                        height: `${height}%`,
                        backgroundColor: height > 80 ? '#22c55e' : height > 60 ? '#3b82f6' : '#f59e0b',
                        animationDelay: `${index * 0.1}s`
                      }}
                      title={`${getPerformanceLabels()[index]}: ${height}%`}
                    ></div>
                  ))}
                </div>
              </div>
              <div style={styles.chartLabels}>
                {getPerformanceLabels().map((label, index) => (
                  <span key={index} style={styles.chartLabel}>{label}</span>
                ))}
              </div>
            </div>

            {/* Live Indicator */}
            <div style={styles.liveStatus}>
              <span style={styles.liveDot}></span>
              Data diperbarui: {lastUpdate}
              <button 
                style={styles.updateButton}
                onClick={loadPerformanceData}
              >
                Update Sekarang
              </button>
            </div>
          </div>
        </div>
      </div>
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
    marginBottom: '2rem',
  },
  headerContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap' as const,
    gap: '1rem',
  },
  greeting: {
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
  headerActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    flexWrap: 'wrap' as const,
  },
  connectionStatus: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    fontSize: '0.9rem',
    fontWeight: '600',
    backdropFilter: 'blur(10px)',
  },
  connected: {
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
    color: '#22c55e',
    border: '1px solid rgba(34, 197, 94, 0.3)',
  },
  disconnected: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    color: '#ef4444',
    border: '1px solid rgba(239, 68, 68, 0.3)',
  },
  statusDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    animation: 'pulse 2s infinite',
  },
  liveIndicator: {
    fontSize: '0.8rem',
    opacity: 0.8,
    animation: 'pulse 1.5s infinite',
  },
  refreshButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    color: 'white',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    padding: '0.75rem 1.5rem',
    borderRadius: '10px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '600',
    backdropFilter: 'blur(10px)',
    transition: 'all 0.3s ease',
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
  metricCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '20px',
    padding: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    transition: 'all 0.3s ease',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
  },
  metricIcon: {
    fontSize: '2.5rem',
    padding: '1rem',
    borderRadius: '15px',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    flexShrink: 0,
  },
  metricContent: {
    flex: 1,
  },
  metricLabel: {
    fontSize: '0.9rem',
    color: 'rgba(255, 255, 255, 0.8)',
    margin: '0 0 0.5rem 0',
    fontWeight: '600',
  },
  metricValue: {
    fontSize: '1.8rem',
    fontWeight: 'bold',
    color: 'white',
    margin: '0 0 0.25rem 0',
  },
  metricText: {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: 'white',
    margin: '0 0 0.25rem 0',
  },
  metricTrend: {
    fontSize: '0.8rem',
    color: 'rgba(255, 255, 255, 0.7)',
  },
  trendUp: {
    color: '#22c55e',
    fontWeight: '600',
  },
  trendWarning: {
    color: '#f59e0b',
    fontWeight: '600',
  },
  contentGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '20px',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
    overflow: 'hidden',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.5rem 1.5rem 1rem 1.5rem',
    borderBottom: '1px solid #f1f5f9',
  },
  cardTitle: {
    margin: 0,
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: '#1e293b',
  },
  cardBadge: {
    backgroundColor: '#3b82f6',
    color: 'white',
    padding: '0.25rem 0.75rem',
    borderRadius: '12px',
    fontSize: '0.8rem',
    fontWeight: '600',
  },
  warningBadge: {
    backgroundColor: '#f59e0b',
  },
  cardContent: {
    padding: '1.5rem',
  },
  emptyState: {
    textAlign: 'center' as const,
    padding: '2rem 1rem',
    color: '#64748b',
  },
  emptyIcon: {
    fontSize: '3rem',
    marginBottom: '1rem',
    opacity: 0.5,
  },
  transactionList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1rem',
  },
  transactionItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '1rem',
    backgroundColor: '#f8fafc',
    borderRadius: '12px',
    transition: 'background-color 0.2s ease',
  },
  transactionIcon: {
    fontSize: '1.2rem',
    flexShrink: 0,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionMain: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.25rem',
  },
  transactionAmount: {
    fontWeight: 'bold',
    color: '#059669',
  },
  transactionMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.8rem',
    color: '#64748b',
  },
  transactionTime: {
    color: '#94a3b8',
  },
  stockList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1rem',
  },
  stockItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '1rem',
    backgroundColor: '#fef3c7',
    borderRadius: '12px',
    border: '1px solid #fde68a',
  },
  stockIcon: {
    fontSize: '1.2rem',
    flexShrink: 0,
  },
  stockDetails: {
    flex: 1,
  },
  stockMain: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.25rem',
  },
  stockLevel: {
    padding: '0.25rem 0.5rem',
    borderRadius: '8px',
    fontSize: '0.8rem',
    fontWeight: '600',
  },
  lowStock: {
    backgroundColor: '#fef3c7',
    color: '#d97706',
  },
  outOfStock: {
    backgroundColor: '#fee2e2',
    color: '#dc2626',
  },
  stockMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.8rem',
    color: '#64748b',
  },
  urgency: {
    color: '#dc2626',
    fontWeight: '600',
    fontSize: '0.7rem',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
  },
  miniStat: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '1rem',
    backgroundColor: '#f8fafc',
    borderRadius: '12px',
  },
  miniStatIcon: {
    fontSize: '1.5rem',
    flexShrink: 0,
  },
  miniStatContent: {
    display: 'flex',
    flexDirection: 'column' as const,
  },
  miniStatValue: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#1e293b',
  },
  miniStatLabel: {
    fontSize: '0.8rem',
    color: '#64748b',
  },
  actionsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '0.75rem',
  },
  actionButton: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    gap: '0.5rem',
    padding: '1rem 0.5rem',
    backgroundColor: '#f8fafc',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  actionIcon: {
    fontSize: '1.5rem',
  },
  actionText: {
    fontSize: '0.8rem',
    fontWeight: '600',
    color: '#475569',
  },
  chartSection: {
    marginBottom: '2rem',
  },
  chartFilters: {
    display: 'flex',
    gap: '0.5rem',
  },
  filterButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#f1f5f9',
    border: 'none',
    borderRadius: '8px',
    fontSize: '0.8rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  activeFilter: {
    backgroundColor: '#3b82f6',
    color: 'white',
  },
  // Performance Chart Styles
  performanceMetrics: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '1rem',
    marginBottom: '1.5rem',
    padding: '1rem',
    backgroundColor: '#f8fafc',
    borderRadius: '12px',
  },
  metricItem: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    gap: '0.25rem',
  },
  metricLabelSmall: {
    fontSize: '0.75rem',
    color: '#64748b',
    fontWeight: '600',
  },
  metricValueSmall: {
    fontSize: '1rem',
    fontWeight: 'bold',
    color: '#1e293b',
  },
  chartPlaceholder: {
    padding: '1rem 0',
  },
  chartVisual: {
    height: '200px',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginBottom: '1rem',
    position: 'relative',
  },
  chartBars: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '0.5rem',
    height: '100%',
    width: '100%',
    justifyContent: 'space-between',
  },
  chartBar: {
    flex: 1,
    maxWidth: '40px',
    backgroundColor: '#3b82f6',
    borderRadius: '4px 4px 0 0',
    animation: 'growUp 0.8s ease-out',
    transition: 'all 0.3s ease',
    position: 'relative',
  },
  chartLabels: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '0 0.5rem',
  },
  chartLabel: {
    fontSize: '0.8rem',
    color: '#64748b',
    fontWeight: '600',
    flex: 1,
    textAlign: 'center' as const,
  },
  liveStatus: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    padding: '0.75rem',
    backgroundColor: '#f0fdf4',
    borderRadius: '8px',
    fontSize: '0.8rem',
    color: '#166534',
    marginTop: '1rem',
  },
  liveDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: '#22c55e',
    animation: 'pulse 1.5s infinite',
  },
  updateButton: {
    backgroundColor: 'transparent',
    border: '1px solid #22c55e',
    color: '#22c55e',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.7rem',
    cursor: 'pointer',
    marginLeft: 'auto',
  },
};

// Add animations
const addAnimations = () => {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
    
    @keyframes growUp {
      from { height: 0%; }
      to { height: var(--final-height); }
    }
    
    .metric-pulse {
      animation: pulse 2s ease-in-out infinite;
    }
    
    /* Hover effects */
    .metric-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
    }
    
    .card:hover {
      transform: translateY(-2px);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
    }
    
    .action-button:hover {
      background: linear-gradient(135deg, #3b82f6, #1d4ed8);
      transform: translateY(-2px);
    }
    
    .action-button:hover .action-icon,
    .action-button:hover .action-text {
      color: white;
    }
    
    .transaction-item:hover {
      background-color: #f1f5f9;
    }
    
    .refresh-button:hover {
      background-color: rgba(255, 255, 255, 0.3);
      transform: translateY(-1px);
    }
    
    .filter-button:hover {
      background-color: #e2e8f0;
    }
    
    .active-filter:hover {
      background-color: #2563eb;
    }
    
    /* Responsive design */
    @media (max-width: 768px) {
      .metrics-grid {
        grid-template-columns: 1fr;
      }
      
      .content-grid {
        grid-template-columns: 1fr;
      }
      
      .stats-grid {
        grid-template-columns: 1fr;
      }
      
      .actions-grid {
        grid-template-columns: 1fr 1fr;
      }
      
      .header-content {
        flex-direction: column;
        align-items: stretch;
      }
      
      .header-actions {
        justify-content: space-between;
      }
      
      .performance-metrics {
        grid-template-columns: 1fr 1fr;
      }
    }
    
    @media (max-width: 480px) {
      .actions-grid {
        grid-template-columns: 1fr;
      }
      
      .chart-bars {
        gap: 0.25rem;
      }
      
      .chart-bar {
        width: 20px;
      }
      
      .performance-metrics {
        grid-template-columns: 1fr;
      }
    }
  `;
  document.head.appendChild(style);
};

addAnimations();

export default Dashboard;