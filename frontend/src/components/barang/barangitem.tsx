import React from 'react';
import { Barang } from '../../types';

interface BarangItemProps {
  barang: Barang;
  onEdit: (barang: Barang) => void;
  onDelete: (id: number) => void;
}

const BarangItem: React.FC<BarangItemProps> = ({ barang, onEdit, onDelete }) => {
  const nilaiInventori = barang.harga * barang.stok;
  
  const getStockStatus = (stok: number) => {
    if (stok === 0) return { text: 'HABIS', color: '#ef4444', bgColor: '#fef2f2' };
    if (stok < 5) return { text: 'KRITIS', color: '#f59e0b', bgColor: '#fffbeb' };
    if (stok < 10) return { text: 'MENIPIS', color: '#f59e0b', bgColor: '#fffbeb' };
    return { text: 'AMAN', color: '#10b981', bgColor: '#f0fdf4' };
  };

  const status = getStockStatus(barang.stok);

  return (
    <div style={{
      ...styles.tableRow,
      ...styles.tableBodyRow
    }}>
      <div style={styles.td}>
        <span style={styles.idBadge}>#{barang.id_barang}</span>
      </div>
      <div style={styles.td}>
        <div style={styles.productInfo}>
          <strong style={styles.productName}>{barang.nama_barang}</strong>
        </div>
      </div>
      <div style={styles.td}>
        <span style={styles.price}>Rp {barang.harga.toLocaleString('id-ID')}</span>
      </div>
      <div style={styles.td}>
        <span style={{
          ...styles.stock,
          ...(barang.stok === 0 ? styles.outOfStock : {}),
          ...(barang.stok < 10 ? styles.lowStock : {})
        }}>
          {barang.stok}
        </span>
      </div>
      <div style={styles.td}>
        <span style={styles.inventoryValue}>
          Rp {nilaiInventori.toLocaleString('id-ID')}
        </span>
      </div>
      <div style={styles.td}>
        <span style={{
          ...styles.status,
          color: status.color,
          backgroundColor: status.bgColor
        }}>
          {status.text}
        </span>
      </div>
      <div style={styles.td}>
        <div style={styles.actionGroup}>
          <button
            style={styles.editButton}
            onClick={() => onEdit(barang)}
            title="Edit barang"
          >
            <span style={styles.buttonIcon}>✏️</span>
            Edit
          </button>
          <button
            style={styles.deleteButton}
            onClick={() => onDelete(barang.id_barang)}
            title="Hapus barang"
          >
            <span style={styles.buttonIcon}>🗑️</span>
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  tableRow: {
    display: 'grid',
    gridTemplateColumns: '80px 1fr 150px 100px 150px 120px 150px',
    gap: '1rem',
    padding: '1rem 1.5rem',
    borderBottom: '1px solid #f1f5f9',
    transition: 'all 0.2s ease',
  },
  tableBodyRow: {
    backgroundColor: 'white',
  },
  td: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '0.9rem',
  },
  idBadge: {
    backgroundColor: '#f1f5f9',
    color: '#64748b',
    padding: '0.25rem 0.5rem',
    borderRadius: '6px',
    fontSize: '0.8rem',
    fontWeight: '600',
  },
  productInfo: {
    minWidth: 0,
  },
  productName: {
    color: '#1f2937',
    fontSize: '0.9rem',
    fontWeight: '600',
  },
  price: {
    color: '#059669',
    fontWeight: 'bold',
    fontSize: '0.9rem',
  },
  stock: {
    padding: '0.25rem 0.75rem',
    borderRadius: '20px',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    textAlign: 'center' as const,
  },
  lowStock: {
    backgroundColor: '#fef3c7',
    color: '#d97706',
  },
  outOfStock: {
    backgroundColor: '#fee2e2',
    color: '#dc2626',
  },
  inventoryValue: {
    color: '#374151',
    fontWeight: '600',
    fontSize: '0.9rem',
  },
  status: {
    padding: '0.4rem 0.75rem',
    borderRadius: '20px',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    textAlign: 'center' as const,
  },
  actionGroup: {
    display: 'flex',
    gap: '0.5rem',
  },
  editButton: {
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    padding: '0.5rem 0.75rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '0.8rem',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
    transition: 'all 0.2s ease',
  },
  deleteButton: {
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    padding: '0.5rem 0.75rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '0.8rem',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
    transition: 'all 0.2s ease',
  },
  buttonIcon: {
    fontSize: '0.8rem',
  },
};

// Add hover effects
const addBarangItemStyles = () => {
  const style = document.createElement('style');
  style.textContent = `
    .table-body-row:hover {
      background-color: #f8fafc !important;
      transform: translateX(4px);
    }
    
    .edit-button:hover {
      background-color: #2563eb !important;
      transform: translateY(-1px);
    }
    
    .delete-button:hover {
      background-color: #dc2626 !important;
      transform: translateY(-1px);
    }
    
    @media (max-width: 768px) {
      .table-body-row:hover {
        transform: none;
      }
    }
  `;
  document.head.appendChild(style);
};

addBarangItemStyles();

export default BarangItem;