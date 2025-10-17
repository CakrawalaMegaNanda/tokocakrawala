import React from 'react';
import { Transaksi } from '../../types';

interface TransaksiReportProps {
  transaksi: Transaksi[];
  filterStartDate?: string;
  filterEndDate?: string;
}

const TransaksiReport: React.FC<TransaksiReportProps> = ({ 
  transaksi, 
  filterStartDate, 
  filterEndDate 
}) => {
  const totalPendapatan = transaksi.reduce((sum, item) => sum + item.total_harga, 0);
  const totalItems = transaksi.reduce((sum, item) => sum + item.jumlah, 0);
  
  const currentDate = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="print-only" style={styles.container}>
      {/* Header Laporan */}
      <div style={styles.header}>
        <div style={styles.companyInfo}>
          <h1 style={styles.companyName}>TOKO CAKRAWALA</h1>
          <p style={styles.companyAddress}>
            Jl. Merdeka No. 123, Jakarta - Telp: (021) 1234-5678
          </p>
        </div>
        <div style={styles.reportInfo}>
          <h2 style={styles.reportTitle}>LAPORAN TRANSAKSI</h2>
          <p style={styles.reportPeriod}>
            Periode: {filterStartDate ? new Date(filterStartDate).toLocaleDateString('id-ID') : 'Semua Data'} 
            {filterEndDate && ` - ${new Date(filterEndDate).toLocaleDateString('id-ID')}`}
          </p>
          <p style={styles.reportDate}>Dicetak pada: {currentDate}</p>
        </div>
      </div>

      {/* Summary Stats */}
      <div style={styles.summary}>
        <div style={styles.summaryItem}>
          <span style={styles.summaryLabel}>Total Transaksi:</span>
          <span style={styles.summaryValue}>{transaksi.length}</span>
        </div>
        <div style={styles.summaryItem}>
          <span style={styles.summaryLabel}>Total Item Terjual:</span>
          <span style={styles.summaryValue}>{totalItems}</span>
        </div>
        <div style={styles.summaryItem}>
          <span style={styles.summaryLabel}>Total Pendapatan:</span>
          <span style={styles.summaryValue}>{formatCurrency(totalPendapatan)}</span>
        </div>
      </div>

      {/* Tabel Transaksi */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>No</th>
            <th style={styles.th}>Tanggal</th>
            <th style={styles.th}>ID Transaksi</th>
            <th style={styles.th}>Nama Pembeli</th>
            <th style={styles.th}>Nama Barang</th>
            <th style={styles.th}>Qty</th>
            <th style={styles.th}>Harga Satuan</th>
            <th style={styles.th}>Total Harga</th>
          </tr>
        </thead>
        <tbody>
          {transaksi.map((item, index) => (
            <tr key={item.id_transaksi} style={index % 2 === 0 ? styles.trEven : styles.trOdd}>
              <td style={styles.td}>{index + 1}</td>
              <td style={styles.td}>
                {new Date(item.tanggal).toLocaleDateString('id-ID')}
              </td>
              <td style={styles.td}>TRX{item.id_transaksi.toString().padStart(3, '0')}</td>
              <td style={styles.td}>{item.nama_pembeli}</td>
              <td style={styles.td}>{item.nama_barang}</td>
              <td style={{...styles.td, ...styles.tdCenter}}>{item.jumlah}</td>
              <td style={{...styles.td, ...styles.tdRight}}>
                {formatCurrency(item.harga || 0)}
              </td>
              <td style={{...styles.td, ...styles.tdRight, ...styles.totalPrice}}>
                {formatCurrency(item.total_harga)}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={5} style={{...styles.td, ...styles.footerLabel}}>
              TOTAL KESELURUHAN
            </td>
            <td style={{...styles.td, ...styles.tdCenter, ...styles.footerValue}}>
              {totalItems}
            </td>
            <td style={{...styles.td, ...styles.tdRight, ...styles.footerLabel}}>
              -
            </td>
            <td style={{...styles.td, ...styles.tdRight, ...styles.footerValue}}>
              {formatCurrency(totalPendapatan)}
            </td>
          </tr>
        </tfoot>
      </table>

      {/* Footer Laporan */}
      <div style={styles.footer}>
        <div style={styles.signature}>
          <div style={styles.signatureLine}></div>
          <p style={styles.signatureText}>Manager Toko Cakrawala</p>
        </div>
        <div style={styles.notes}>
          <p style={styles.noteText}>
            * Laporan ini dicetak secara otomatis dari sistem
          </p>
          <p style={styles.noteText}>
            * Data transaksi update hingga: {currentDate}
          </p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '0',
    backgroundColor: 'white',
    color: 'black',
    fontFamily: 'Arial, sans-serif',
    fontSize: '12px',
    lineHeight: 1.4,
    width: '100%',
    margin: '0',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '20px',
    paddingBottom: '15px',
    borderBottom: '2px solid #333',
  },
  companyInfo: {
    flex: 1,
  },
  companyName: {
    fontSize: '20px',
    fontWeight: 'bold',
    margin: '0 0 5px 0',
    color: '#333',
  },
  companyAddress: {
    fontSize: '11px',
    margin: '0',
    color: '#666',
  },
  reportInfo: {
    textAlign: 'right' as const,
  },
  reportTitle: {
    fontSize: '16px',
    fontWeight: 'bold',
    margin: '0 0 5px 0',
    color: '#333',
  },
  reportPeriod: {
    fontSize: '11px',
    margin: '0 0 3px 0',
    color: '#666',
  },
  reportDate: {
    fontSize: '11px',
    margin: '0',
    color: '#666',
  },
  summary: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '20px',
    padding: '15px',
    backgroundColor: '#f8f9fa',
    border: '1px solid #dee2e6',
    borderRadius: '5px',
  },
  summaryItem: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    flex: 1,
  },
  summaryLabel: {
    fontSize: '11px',
    color: '#666',
    marginBottom: '5px',
  },
  summaryValue: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#333',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse' as const,
    marginBottom: '20px',
  },
  th: {
    border: '1px solid #333',
    padding: '8px',
    backgroundColor: '#f8f9fa',
    fontWeight: 'bold',
    textAlign: 'left' as const,
    fontSize: '11px',
  },
  td: {
    border: '1px solid #ddd',
    padding: '8px',
    fontSize: '11px',
    textAlign: 'left' as const,
  },
  tdCenter: {
    textAlign: 'center' as const,
  },
  tdRight: {
    textAlign: 'right' as const,
  },
  trEven: {
    backgroundColor: '#fff',
  },
  trOdd: {
    backgroundColor: '#f8f9fa',
  },
  totalPrice: {
    fontWeight: 'bold',
    color: '#2e7d32',
  },
  footerLabel: {
    fontWeight: 'bold',
    backgroundColor: '#f8f9fa',
  },
  footerValue: {
    fontWeight: 'bold',
    backgroundColor: '#f8f9fa',
    color: '#2e7d32',
    fontSize: '12px',
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: '30px',
    paddingTop: '20px',
    borderTop: '2px solid #333',
  },
  signature: {
    flex: 1,
  },
  signatureLine: {
    width: '200px',
    height: '1px',
    backgroundColor: '#333',
    marginBottom: '5px',
  },
  signatureText: {
    fontSize: '11px',
    margin: '0',
    color: '#666',
  },
  notes: {
    flex: 1,
    textAlign: 'right' as const,
  },
  noteText: {
    fontSize: '10px',
    margin: '2px 0',
    color: '#999',
    fontStyle: 'italic' as const,
  },
};

export default TransaksiReport;