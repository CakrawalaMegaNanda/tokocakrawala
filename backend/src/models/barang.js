const db = require('../config/database');

const Barang = {
  getAll: (callback) => {
    db.query('SELECT * FROM barang ORDER BY id_barang DESC', callback);
  },

  getById: (id, callback) => {
    db.query('SELECT * FROM barang WHERE id_barang = ?', [id], callback);
  },

  create: (data, callback) => {
    const { nama_barang, harga, stok } = data;
    db.query(
      'INSERT INTO barang (nama_barang, harga, stok) VALUES (UPPER(?), ?, ?)',
      [nama_barang, harga, stok],
      callback
    );
  },

  update: (id, data, callback) => {
    const { nama_barang, harga, stok } = data;
    db.query(
      'UPDATE barang SET nama_barang = UPPER(?), harga = ?, stok = ? WHERE id_barang = ?',
      [nama_barang, harga, stok, id],
      callback
    );
  },

  delete: (id, callback) => {
    db.query('DELETE FROM barang WHERE id_barang = ?', [id], callback);
  }
};

module.exports = Barang;