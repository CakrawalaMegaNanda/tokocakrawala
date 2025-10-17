import React, { useState, useEffect } from 'react';
import { Barang, CreateBarangData } from '../../types';
import { barangAPI } from '../../services/api';

interface BarangFormProps {
  barang?: Barang | null;
  onSubmit: () => void;
  onClose: () => void;
}

const BarangForm: React.FC<BarangFormProps> = ({ barang, onSubmit, onClose }) => {
  const [formData, setFormData] = useState<CreateBarangData>({
    nama_barang: '',
    harga: 0,
    stok: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    console.log('BarangForm mounted with:', barang);
    if (barang) {
      setFormData({
        nama_barang: barang.nama_barang,
        harga: barang.harga,
        stok: barang.stok,
      });
    } else {
      // Reset form for new item
      setFormData({
        nama_barang: '',
        harga: 0,
        stok: 0,
      });
    }
  }, [barang]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Validation
    if (!formData.nama_barang.trim()) {
      setError('Nama barang harus diisi');
      setLoading(false);
      return;
    }

    if (formData.harga < 0) {
      setError('Harga tidak boleh negatif');
      setLoading(false);
      return;
    }

    if (formData.stok < 0) {
      setError('Stok tidak boleh negatif');
      setLoading(false);
      return;
    }

    try {
      console.log('Submitting form data:', formData);
      
      if (barang) {
        await barangAPI.update(barang.id_barang, formData);
        console.log('Update successful');
      } else {
        await barangAPI.create(formData);
        console.log('Create successful');
      }
      
      onSubmit();
    } catch (error: any) {
      console.error('Error saving barang:', error);
      setError(error.response?.data?.message || error.message || 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: name === 'nama_barang' ? value : Number(value)
    }));
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div style={styles.overlay} onClick={handleOverlayClick}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h2 style={styles.title}>{barang ? 'Edit Barang' : 'Tambah Barang'}</h2>
          <button style={styles.closeButton} onClick={onClose}>✕</button>
        </div>
        
        {error && (
          <div style={styles.errorAlert}>
            ⚠️ {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Nama Barang *
            </label>
            <input
              type="text"
              name="nama_barang"
              value={formData.nama_barang}
              onChange={handleChange}
              style={styles.input}
              placeholder="Masukkan nama barang"
              required
              disabled={loading}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Harga (Rp) *
            </label>
            <input
              type="number"
              name="harga"
              value={formData.harga}
              onChange={handleChange}
              style={styles.input}
              min="0"
              step="1000"
              placeholder="0"
              required
              disabled={loading}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Stok *
            </label>
            <input
              type="number"
              name="stok"
              value={formData.stok}
              onChange={handleChange}
              style={styles.input}
              min="0"
              placeholder="0"
              required
              disabled={loading}
            />
          </div>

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
              disabled={loading}
            >
              {loading ? '🔄 Menyimpan...' : (barang ? '💾 Update' : '➕ Simpan')}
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
  input: {
    padding: '0.75rem',
    border: '1px solid #ced4da',
    borderRadius: '6px',
    fontSize: '1rem',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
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
    minWidth: '100px',
  },
  loadingButton: {
    backgroundColor: '#95a5a6',
    cursor: 'not-allowed',
  },
};

export default BarangForm;