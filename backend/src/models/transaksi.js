const db = require('../config/database');

const Transaksi = {
  getAll: (callback) => {
    db.query(`
      SELECT t.*, p.nama_pembeli, b.nama_barang, b.harga 
      FROM transaksi t 
      JOIN pembeli p ON t.id_pembeli = p.id_pembeli 
      JOIN barang b ON t.id_barang = b.id_barang 
      ORDER BY t.tanggal DESC
    `, callback);
  },

  getById: (id, callback) => {
    db.query(`
      SELECT t.*, p.nama_pembeli, b.nama_barang, b.harga 
      FROM transaksi t 
      JOIN pembeli p ON t.id_pembeli = p.id_pembeli 
      JOIN barang b ON t.id_barang = b.id_barang 
      WHERE t.id_transaksi = ?
    `, [id], callback);
  },

  getByDateRange: (startDate, endDate, callback) => {
    db.query(`
      SELECT t.*, p.nama_pembeli, b.nama_barang, b.harga 
      FROM transaksi t 
      JOIN pembeli p ON t.id_pembeli = p.id_pembeli 
      JOIN barang b ON t.id_barang = b.id_barang 
      WHERE t.tanggal BETWEEN ? AND ? 
      ORDER BY t.tanggal DESC
    `, [startDate, endDate], callback);
  },

  create: (data, callback) => {
    const { id_pembeli, id_barang, jumlah, total_harga } = data;
    db.query(
      'INSERT INTO transaksi (id_pembeli, id_barang, jumlah, total_harga, tanggal) VALUES (?, ?, ?, ?, NOW())',
      [id_pembeli, id_barang, jumlah, total_harga],
      callback
    );
  },

  update: (id, data, callback) => {
    const { id_pembeli, id_barang, jumlah, total_harga } = data;
    db.query(
      'UPDATE transaksi SET id_pembeli = ?, id_barang = ?, jumlah = ?, total_harga = ? WHERE id_transaksi = ?',
      [id_pembeli, id_barang, jumlah, total_harga, id],
      callback
    );
  },

  delete: (id, callback) => {
    db.query('DELETE FROM transaksi WHERE id_transaksi = ?', [id], callback);
  },

  // Fungsi Agregat
  getDashboardStats: (callback) => {
    db.query(`
      SELECT 
        (SELECT COUNT(*) FROM transaksi) as total_transaksi,
        (SELECT COALESCE(SUM(total_harga), 0) FROM transaksi) as total_pendapatan,
        (SELECT nama_barang FROM barang WHERE id_barang = (
          SELECT id_barang FROM transaksi 
          GROUP BY id_barang 
          ORDER BY SUM(jumlah) DESC 
          LIMIT 1
        )) as barang_terlaris
    `, callback);
  }
};

module.exports = Transaksi;