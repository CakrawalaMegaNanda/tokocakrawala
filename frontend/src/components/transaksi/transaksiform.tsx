import React, { useState, useEffect } from 'react';
import { Transaksi, CreateTransaksiData, Barang, Pembeli } from '../../types';
import { transaksiAPI, barangAPI, pembeliAPI } from '../../services/api';

interface TransaksiFormProps {
  transaksi?: Transaksi | null;
  onSubmit: () => void;
  onClose: () => void;
}

const TransaksiForm: React.FC<TransaksiFormProps> = ({ transaksi, onSubmit, onClose }) => {
  const [formData, setFormData] = useState<CreateTransaksiData>({
    id_pembeli: 0,
    id_barang: 0,
    jumlah: 1,
  });
  const [barangList, setBarangList] = useState<Barang[]>([]);
  const [pembeliList, setPembeliList] = useState<Pembeli[]>([]);
  const [selectedBarang, setSelectedBarang] = useState<Barang | null>(null);
  const [loading, setLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    console.log('TransaksiForm mounted with:', transaksi);
    loadFormData();
  }, []);

  useEffect(() => {
    if (formData.id_barang > 0) {
      const barang = barangList.find(b => b.id_barang === formData.id_barang);
      setSelectedBarang(barang || null);
    }
  }, [formData.id_barang, barangList]);

  const loadFormData = async () => {
    try {
      setFormLoading(true);
      console.log('Loading form data...');
      
      const [barangResponse, pembeliResponse] = await Promise.all([
        barangAPI.getAll(),
        pembeliAPI.getAll()
      ]);
      
      setBarangList(barangResponse.data);
      setPembeliList(pembeliResponse.data);

      if (transaksi) {
        console.log('Setting form data for edit:', transaksi);
        setFormData({
          id_pembeli: transaksi.id_pembeli,
          id_barang: transaksi.id_barang,
          jumlah: transaksi.jumlah,
        });
      } else {
        console.log('Setting form data for new transaction');
        // Set default values for new transaction
        setFormData({
          id_pembeli: pembeliResponse.data[0]?.id_pembeli || 0,
          id_barang: barangResponse.data[0]?.id_barang || 0,
          jumlah: 1,
        });
      }
    } catch (error: any) {
      console.error('Error loading form data:', error);
      setError('Gagal memuat data form: ' + error.message);
    } finally {
      setFormLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Validation
    if (!formData.id_pembeli || !formData.id_barang || !formData.jumlah) {
      setError('Semua field harus diisi');
      setLoading(false);
      return;
    }

    if (formData.jumlah <= 0) {
      setError('Jumlah harus lebih dari 0');
      setLoading(false);
      return;
    }

    if (selectedBarang && formData.jumlah > selectedBarang.stok) {
      setError(`Stok tidak mencukupi. Stok tersedia: ${selectedBarang.stok}`);
      setLoading(false);
      return;
    }

    try {
      console.log('Submitting transaction data:', formData);
      
      if (transaksi) {
        // Untuk update, kita perlu mengirim total_harga juga
        const total_harga = selectedBarang ? selectedBarang.harga * formData.jumlah : 0;
        const updateData = {
          ...formData,
          total_harga: total_harga
        };
        console.log('Updating transaction:', transaksi.id_transaksi, updateData);
        await transaksiAPI.update(transaksi.id_transaksi, updateData);
      } else {
        console.log('Creating new transaction');
        await transaksiAPI.create(formData);
      }
      
      onSubmit();
    } catch (error: any) {
      console.error('Error saving transaction:', error);
      setError(error.response?.data?.message || error.message || 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    const numericValue = name === 'jumlah' ? parseInt(value) || 0 : parseInt(value) || 0;
    
    setFormData(prev => ({
      ...prev,
      [name]: numericValue
    }));
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const totalHarga = selectedBarang ? selectedBarang.harga * formData.jumlah : 0;

  if (formLoading) {
    return (
      <div style={styles.overlay} onClick={handleOverlayClick}>
        <div style={styles.modal}>
          <div style={styles.loading}>
            <div style={styles.spinner}></div>
            <p>Memuat data form...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.overlay} onClick={handleOverlayClick}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h2 style={styles.title}>
            {transaksi ? '✏️ Edit Transaksi' : '➕ Tambah Transaksi'}
          </h2>
          <button style={styles.closeButton} onClick={onClose}>✕</button>
        </div>
        
        {error && (
          <div style={styles.errorAlert}>
            ⚠️ {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Pembeli *</label>
            <select
              name="id_pembeli"
              value={formData.id_pembeli}
              onChange={handleChange}
              style={styles.select}
              required
              disabled={loading}
            >
              <option value={0}>Pilih Pembeli</option>
              {pembeliList.map(pembeli => (
                <option key={pembeli.id_pembeli} value={pembeli.id_pembeli}>
                  {pembeli.nama_pembeli} - {pembeli.alamat}
                </option>
              ))}
            </select>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Barang *</label>
            <select
              name="id_barang"
              value={formData.id_barang}
              onChange={handleChange}
              style={styles.select}
              required
              disabled={loading}
            >
              <option value={0}>Pilih Barang</option>
              {barangList.map(barang => (
                <option 
                  key={barang.id_barang} 
                  value={barang.id_barang}
                  disabled={barang.stok === 0}
                >
                  {barang.nama_barang} - Rp {barang.harga.toLocaleString('id-ID')} 
                  {barang.stok === 0 ? ' (Stok Habis)' : ` (Stok: ${barang.stok})`}
                </option>
              ))}
            </select>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Jumlah *</label>
            <input
              type="number"
              name="jumlah"
              value={formData.jumlah}
              onChange={handleChange}
              style={styles.input}
              min="1"
              max={selectedBarang?.stok || 1}
              required
              disabled={loading || !selectedBarang}
            />
            {selectedBarang && (
              <div style={styles.stockInfo}>
                Stok tersedia: <strong>{selectedBarang.stok}</strong>
              </div>
            )}
          </div>

          {selectedBarang && formData.jumlah > 0 && (
            <div style={styles.totalSection}>
              <h3 style={styles.totalTitle}>Detail Harga</h3>
              <div style={styles.priceBreakdown}>
                <div style={styles.priceRow}>
                  <span>Harga Satuan:</span>
                  <span>Rp {selectedBarang.harga.toLocaleString('id-ID')}</span>
                </div>
                <div style={styles.priceRow}>
                  <span>Jumlah:</span>
                  <span>{formData.jumlah}</span>
                </div>
                <div style={{...styles.priceRow, ...styles.totalRow}}>
                  <span><strong>Total Harga:</strong></span>
                  <span><strong>Rp {totalHarga.toLocaleString('id-ID')}</strong></span>
                </div>
              </div>
            </div>
          )}

          <div style={styles.buttonGroup}>
            <button
              type="button"
              onClick={onClose}
              style={styles.cancelButton}
              disabled={loading}
            >
              Batal
            </button>
            <button
              type="submit"
              style={{
                ...styles.submitButton,
                ...(loading ? styles.loadingButton : {})
              }}
              disabled={loading || !formData.id_pembeli || !formData.id_barang || formData.jumlah <= 0}
            >
              {loading ? '🔄 Menyimpan...' : (transaksi ? '💾 Update' : '💳 Buat Transaksi')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    padding: '1rem',
  },
  modal: {
    backgroundColor: 'white',
    padding: '0',
    borderRadius: '12px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
    width: '100%',
    maxWidth: '500px',
    maxHeight: '90vh',
    overflow: 'auto',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.5rem',
    borderBottom: '1px solid #e9ecef',
  },
  title: {
    margin: 0,
    fontSize: '1.25rem',
    color: '#2c3e50',
    fontWeight: 'bold',
  },
  closeButton: {
    background: 'none',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer',
    color: '#6c757d',
    padding: '0.25rem',
    borderRadius: '4px',
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loading: {
    padding: '3rem 2rem',
    textAlign: 'center' as const,
    color: '#6c757d',
  },
  spinner: {
    border: '4px solid #f3f3f3',
    borderTop: '4px solid #3498db',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    animation: 'spin 1s linear infinite',
    margin: '0 auto 1rem auto',
  },
  errorAlert: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
    padding: '0.75rem 1rem',
    margin: '0 1.5rem',
    borderRadius: '6px',
    border: '1px solid #f5c6cb',
    fontSize: '0.9rem',
  },
  form: {
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1.25rem',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.5rem',
  },
  label: {
    fontWeight: '600' as const,
    color: '#2c3e50',
    fontSize: '0.9rem',
  },
  select: {
    padding: '0.75rem',
    border: '1px solid #ced4da',
    borderRadius: '6px',
    fontSize: '1rem',
    backgroundColor: 'white',
  },
  input: {
    padding: '0.75rem',
    border: '1px solid #ced4da',
    borderRadius: '6px',
    fontSize: '1rem',
  },
  stockInfo: {
    fontSize: '0.8rem',
    color: '#6c757d',
    padding: '0.25rem 0',
  },
  totalSection: {
    backgroundColor: '#f8f9fa',
    padding: '1rem',
    borderRadius: '8px',
    border: '1px solid #e9ecef',
  },
  totalTitle: {
    margin: '0 0 1rem 0',
    fontSize: '1rem',
    color: '#2c3e50',
  },
  priceBreakdown: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.5rem',
  },
  priceRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.9rem',
  },
  totalRow: {
    borderTop: '1px solid #dee2e6',
    paddingTop: '0.5rem',
    marginTop: '0.5rem',
    fontSize: '1rem',
  },
  buttonGroup: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'flex-end',
    marginTop: '1rem',
    paddingTop: '1rem',
    borderTop: '1px solid #e9ecef',
  },
  cancelButton: {
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '600',
    minWidth: '80px',
  },
  submitButton: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '600',
    minWidth: '140px',
  },
  loadingButton: {
    backgroundColor: '#95a5a6',
    cursor: 'not-allowed',
  },
};

// Add spinner animation
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(`
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`, styleSheet.cssRules.length);

export default TransaksiForm;