const db = require('../config/database');

const Pembeli = {
  getAll: (callback) => {
    db.query('SELECT * FROM pembeli ORDER BY id_pembeli DESC', callback);
  },

  getById: (id, callback) => {
    db.query('SELECT * FROM pembeli WHERE id_pembeli = ?', [id], callback);
  },

  searchByName: (nama, callback) => {
    db.query(
      'SELECT * FROM pembeli WHERE nama_pembeli LIKE ? ORDER BY id_pembeli DESC',
      [`%${nama}%`],
      callback
    );
  },

  create: (data, callback) => {
    const { nama_pembeli, alamat } = data;
    db.query(
      'INSERT INTO pembeli (nama_pembeli, alamat) VALUES (?, ?)',
      [nama_pembeli, alamat],
      callback
    );
  },

  update: (id, data, callback) => {
    const { nama_pembeli, alamat } = data;
    db.query(
      'UPDATE pembeli SET nama_pembeli = ?, alamat = ? WHERE id_pembeli = ?',
      [nama_pembeli, alamat, id],
      callback
    );
  },

  delete: (id, callback) => {
    db.query('DELETE FROM pembeli WHERE id_pembeli = ?', [id], callback);
  }
};

module.exports = Pembeli;