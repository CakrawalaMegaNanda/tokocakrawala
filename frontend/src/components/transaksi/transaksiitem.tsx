import React from 'react';
import { Transaksi } from '../../types';

interface TransaksiItemProps {
  transaksi: Transaksi;
  onEdit: (transaksi: Transaksi) => void;
  onDelete: (id: number) => void;
}

const TransaksiItem: React.FC<TransaksiItemProps> = ({ transaksi, onEdit, onDelete }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTransactionType = (total: number) => {
    return total > 1000000 ? 'large' : total > 500000 ? 'medium' : 'small';
  };

  const getStatusColor = (type: string) => {
    switch (type) {
      case 'large':
        return { bg: '#fef3c7', color: '#d97706', label: 'BESAR' };
      case 'medium':
        return { bg: '#dbeafe', color: '#2563eb', label: 'SEDANG' };
      default:
        return { bg: '#f0fdf4', color: '#166534', label: 'KECIL' };
    }
  };

  const transactionType = getTransactionType(transaksi.total_harga);
  const status = getStatusColor(transactionType);

  return (
    <div style={{
      ...styles.tableRow,
      ...styles.tableBodyRow
    }}>
      <div style={styles.td}>
        <div style={styles.transactionId}>
          <span style={styles.idPrefix}>TRX</span>
          <span style={styles.idNumber}>{transaksi.id_transaksi.toString().padStart(3, '0')}</span>
        </div>
      </div>
      <div style={styles.td}>
        <div style={styles.dateTime}>
          <div style={styles.date}>{formatDate(transaksi.tanggal)}</div>
          <div style={styles.time}>{formatTime(transaksi.tanggal)}</div>
        </div>
      </div>
      <div style={styles.td}>
        <div style={styles.customerInfo}>
          <div style={styles.customerAvatar}>
            {transaksi.nama_pembeli?.charAt(0).toUpperCase() || 'C'}
          </div>
          <div style={styles.customerDetails}>
            <strong style={styles.customerName}>{transaksi.nama_pembeli}</strong>
            <span style={styles.customerType}>Regular Customer</span>
          </div>
        </div>
      </div>
      <div style={styles.td}>
        <div style={styles.productInfo}>
          <div style={styles.productIcon}>📦</div>
          <div style={styles.productDetails}>
            <strong style={styles.productName}>{transaksi.nama_barang}</strong>
            <span style={styles.productMeta}>
              Rp {transaksi.harga?.toLocaleString('id-ID')} × {transaksi.jumlah}
            </span>
          </div>
        </div>
      </div>
      <div style={styles.td}>
        <div style={styles.quantity}>
          <span style={styles.quantityBadge}>{transaksi.jumlah}</span>
        </div>
      </div>
      <div style={styles.td}>
        <div style={styles.amount}>
          <span style={styles.amountValue}>Rp {transaksi.total_harga.toLocaleString('id-ID')}</span>
          <span style={styles.amountLabel}>Total</span>
        </div>
      </div>
      <div style={styles.td}>
        <span style={{
          ...styles.status,
          backgroundColor: status.bg,
          color: status.color
        }}>
          {status.label}
        </span>
      </div>
      <div style={styles.td}>
        <div style={styles.actionGroup}>
          <button
            style={styles.editButton}
            onClick={() => onEdit(transaksi)}
            title="Edit transaksi"
          >
            <span style={styles.buttonIcon}>✏️</span>
            Edit
          </button>
          <button
            style={styles.deleteButton}
            onClick={() => onDelete(transaksi.id_transaksi)}
            title="Hapus transaksi"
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
    gridTemplateColumns: '80px 120px 1fr 1fr 80px 120px 100px 150px',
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
  transactionId: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    gap: '0.25rem',
  },
  idPrefix: {
    fontSize: '0.7rem',
    color: '#6b7280',
    fontWeight: '600',
  },
  idNumber: {
    fontSize: '0.9rem',
    fontWeight: 'bold',
    color: '#374151',
  },
  dateTime: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.25rem',
  },
  date: {
    fontSize: '0.85rem',
    fontWeight: '600',
    color: '#1f2937',
  },
  time: {
    fontSize: '0.75rem',
    color: '#6b7280',
  },
  customerInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    minWidth: 0,
  },
  customerAvatar: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: '#3b82f6',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    flexShrink: 0,
  },
  customerDetails: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.1rem',
    minWidth: 0,
  },
  customerName: {
    color: '#1f2937',
    fontSize: '0.85rem',
    fontWeight: '600',
    whiteSpace: 'nowrap' as const,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  customerType: {
    fontSize: '0.7rem',
    color: '#6b7280',
  },
  productInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    minWidth: 0,
  },
  productIcon: {
    fontSize: '1rem',
    flexShrink: 0,
  },
  productDetails: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.1rem',
    minWidth: 0,
  },
  productName: {
    color: '#1f2937',
    fontSize: '0.85rem',
    fontWeight: '600',
    whiteSpace: 'nowrap' as const,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  productMeta: {
    fontSize: '0.7rem',
    color: '#6b7280',
  },
  quantity: {
    display: 'flex',
    justifyContent: 'center',
  },
  quantityBadge: {
    backgroundColor: '#f1f5f9',
    color: '#374151',
    padding: '0.25rem 0.5rem',
    borderRadius: '12px',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    minWidth: '30px',
    textAlign: 'center' as const,
  },
  amount: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.1rem',
  },
  amountValue: {
    fontSize: '0.9rem',
    fontWeight: 'bold',
    color: '#059669',
  },
  amountLabel: {
    fontSize: '0.7rem',
    color: '#6b7280',
  },
  status: {
    padding: '0.4rem 0.75rem',
    borderRadius: '20px',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    textAlign: 'center' as const,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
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

// Add hover effects and animations
const addTransaksiItemStyles = () => {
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
    
    .quantity-badge {
      transition: all 0.2s ease;
    }
    
    .table-body-row:hover .quantity-badge {
      background-color: #e2e8f0;
      transform: scale(1.05);
    }
    
    @media (max-width: 768px) {
      .table-body-row:hover {
        transform: none;
      }
      
      .customer-info,
      .product-info {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
      }
      
      .action-group {
        flex-direction: column;
      }
      
      .transaction-id,
      .date-time,
      .amount {
        align-items: flex-start;
      }
    }
  `;
  document.head.appendChild(style);
};

addTransaksiItemStyles();

export default TransaksiItem;