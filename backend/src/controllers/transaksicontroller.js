const Transaksi = require('../models/transaksi');
const Barang = require('../models/barang');

const transaksiController = {
  getAllTransaksi: (req, res) => {
    Transaksi.getAll((err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  },

  getTransaksiByDate: (req, res) => {
    const { startDate, endDate } = req.query;
    
    if (!startDate || !endDate) {
      return res.status(400).json({ message: 'Parameter startDate dan endDate diperlukan' });
    }

    Transaksi.getByDateRange(startDate, endDate, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  },

  getTransaksiById: (req, res) => {
    const id = req.params.id;
    Transaksi.getById(id, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.length === 0) {
        return res.status(404).json({ message: 'Transaksi tidak ditemukan' });
      }
      res.json(results[0]);
    });
  },

  createTransaksi: (req, res) => {
    const { id_pembeli, id_barang, jumlah } = req.body;

    if (!id_pembeli || !id_barang || !jumlah) {
      return res.status(400).json({ message: 'Semua field harus diisi' });
    }

    if (jumlah <= 0) {
      return res.status(400).json({ message: 'Jumlah harus lebih dari 0' });
    }

    // Cek stok barang
    Barang.getById(id_barang, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.length === 0) {
        return res.status(404).json({ message: 'Barang tidak ditemukan' });
      }

      const barang = results[0];
      if (barang.stok < jumlah) {
        return res.status(400).json({ 
          message: `Stok tidak mencukupi. Stok tersedia: ${barang.stok}` 
        });
      }

      // Hitung total harga
      const total_harga = barang.harga * jumlah;

      // Kurangi stok barang
      Barang.update(id_barang, { 
        ...barang, 
        stok: barang.stok - jumlah 
      }, (err) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        // Buat transaksi
        Transaksi.create({ id_pembeli, id_barang, jumlah, total_harga }, (err, results) => {
          if (err) {
            return res.status(500).json({ error: err.message });
          }
          res.status(201).json({ 
            message: 'Transaksi berhasil dibuat',
            id: results.insertId 
          });
        });
      });
    });
  },

  updateTransaksi: (req, res) => {
    const id = req.params.id;
    Transaksi.update(id, req.body, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ message: 'Transaksi tidak ditemukan' });
      }
      res.json({ message: 'Transaksi berhasil diupdate' });
    });
  },

  deleteTransaksi: (req, res) => {
    const id = req.params.id;
    Transaksi.delete(id, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ message: 'Transaksi tidak ditemukan' });
      }
      res.json({ message: 'Transaksi berhasil dihapus' });
    });
  },

  getDashboardStats: (req, res) => {
    Transaksi.getDashboardStats((err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results[0]);
    });
  }
};

module.exports = transaksiController;