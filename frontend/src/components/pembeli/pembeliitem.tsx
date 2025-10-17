import React from 'react';
import { Pembeli } from '../../types';

interface PembeliItemProps {
  pembeli: Pembeli;
  onEdit: (pembeli: Pembeli) => void;
  onDelete: (id: number) => void;
}

const PembeliItem: React.FC<PembeliItemProps> = ({ pembeli, onEdit, onDelete }) => {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getRandomColor = (id: number) => {
    const colors = [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    ];
    return colors[id % colors.length];
  };

  return (
    <div style={{
      ...styles.tableRow,
      ...styles.tableBodyRow
    }}>
      <div style={styles.td}>
        <span style={styles.idBadge}>#{pembeli.id_pembeli}</span>
      </div>
      <div style={styles.td}>
        <div style={styles.customerInfo}>
          <div style={{
            ...styles.avatar,
            background: getRandomColor(pembeli.id_pembeli)
          }}>
            {getInitials(pembeli.nama_pembeli)}
          </div>
          <div style={styles.customerDetails}>
            <strong style={styles.customerName}>{pembeli.nama_pembeli}</strong>
            <span style={styles.customerId}>ID: {pembeli.id_pembeli}</span>
          </div>
        </div>
      </div>
      <div style={styles.td}>
        <div style={styles.address}>
          <span style={styles.addressText}>{pembeli.alamat}</span>
        </div>
      </div>
      <div style={styles.td}>
        <span style={styles.memberSince}>
          {new Date().toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long'
          })}
        </span>
      </div>
      <div style={styles.td}>
        <span style={styles.status}>
          <span style={styles.statusDot}></span>
          Active
        </span>
      </div>
      <div style={styles.td}>
        <div style={styles.actionGroup}>
          <button
            style={styles.editButton}
            onClick={() => onEdit(pembeli)}
            title="Edit pembeli"
          >
            <span style={styles.buttonIcon}>✏️</span>
            Edit
          </button>
          <button
            style={styles.deleteButton}
            onClick={() => onDelete(pembeli.id_pembeli)}
            title="Hapus pembeli"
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
    gridTemplateColumns: '80px 1fr 2fr 150px 120px 150px',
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
  customerInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    minWidth: 0,
  },
  avatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: '0.8rem',
    flexShrink: 0,
  },
  customerDetails: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.25rem',
    minWidth: 0,
  },
  customerName: {
    color: '#1f2937',
    fontSize: '0.9rem',
    fontWeight: '600',
    whiteSpace: 'nowrap' as const,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  customerId: {
    color: '#6b7280',
    fontSize: '0.75rem',
  },
  address: {
    minWidth: 0,
  },
  addressText: {
    color: '#374151',
    fontSize: '0.85rem',
    lineHeight: 1.4,
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical' as const,
    overflow: 'hidden',
  },
  memberSince: {
    color: '#6b7280',
    fontSize: '0.85rem',
    fontWeight: '500',
  },
  status: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.4rem 0.75rem',
    backgroundColor: '#f0fdf4',
    color: '#166534',
    borderRadius: '20px',
    fontSize: '0.75rem',
    fontWeight: '600',
  },
  statusDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#22c55e',
    animation: 'pulse 2s infinite',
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
const addPembeliItemStyles = () => {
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
    
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
    
    @media (max-width: 768px) {
      .table-body-row:hover {
        transform: none;
      }
      
      .customer-info {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
      }
      
      .action-group {
        flex-direction: column;
      }
    }
  `;
  document.head.appendChild(style);
};

addPembeliItemStyles();

export default PembeliItem;