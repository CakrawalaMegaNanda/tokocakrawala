import React, { useState, useEffect } from 'react';
import { Pembeli, CreatePembeliData } from '../../types';
import { pembeliAPI } from '../../services/api';

interface PembeliFormProps {
  pembeli?: Pembeli | null;
  onSubmit: () => void;
  onClose: () => void;
}

const PembeliForm: React.FC<PembeliFormProps> = ({ pembeli, onSubmit, onClose }) => {
  const [formData, setFormData] = useState<CreatePembeliData>({
    nama_pembeli: '',
    alamat: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (pembeli) {
      setFormData({
        nama_pembeli: pembeli.nama_pembeli,
        alamat: pembeli.alamat,
      });
    }
  }, [pembeli]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (pembeli) {
        await pembeliAPI.update(pembeli.id_pembeli, formData);
      } else {
        await pembeliAPI.create(formData);
      }
      onSubmit();
    } catch (error: any) {
      console.error('Error saving pembeli:', error);
      alert(error.response?.data?.message || 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2>{pembeli ? 'Edit Pembeli' : 'Tambah Pembeli'}</h2>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Nama Pembeli:</label>
            <input
              type="text"
              name="nama_pembeli"
              value={formData.nama_pembeli}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Alamat:</label>
            <textarea
              name="alamat"
              value={formData.alamat}
              onChange={handleChange}
              style={styles.textarea}
              rows={4}
              required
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
              style={styles.submitButton}
              disabled={loading}
            >
              {loading ? 'Menyimpan...' : (pembeli ? 'Update' : 'Simpan')}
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
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modal: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    minWidth: '400px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1rem',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.5rem',
  },
  label: {
    fontWeight: 'bold' as const,
    color: '#2c3e50',
  },
  input: {
    padding: '0.5rem',
    border: '1px solid #bdc3c7',
    borderRadius: '4px',
    fontSize: '1rem',
  },
  textarea: {
    padding: '0.5rem',
    border: '1px solid #bdc3c7',
    borderRadius: '4px',
    fontSize: '1rem',
    resize: 'vertical' as const,
    fontFamily: 'inherit',
  },
  buttonGroup: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'flex-end',
    marginTop: '1rem',
  },
  cancelButton: {
    backgroundColor: '#95a5a6',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  submitButton: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default PembeliForm;