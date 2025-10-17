const Barang = require('../models/barang');

const barangController = {
  getAllBarang: (req, res) => {
    Barang.getAll((err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  },

  getBarangById: (req, res) => {
    const id = req.params.id;
    Barang.getById(id, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.length === 0) {
        return res.status(404).json({ message: 'Barang tidak ditemukan' });
      }
      res.json(results[0]);
    });
  },

  createBarang: (req, res) => {
    const { nama_barang, harga, stok } = req.body;

    // Validasi
    if (!nama_barang || !harga || stok === undefined) {
      return res.status(400).json({ message: 'Semua field harus diisi' });
    }
    if (stok < 0) {
      return res.status(400).json({ message: 'Stok tidak boleh negatif' });
    }
    if (harga < 0) {
      return res.status(400).json({ message: 'Harga tidak boleh negatif' });
    }

    Barang.create(req.body, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({ 
        message: 'Barang berhasil ditambahkan',
        id: results.insertId 
      });
    });
  },

  updateBarang: (req, res) => {
    const id = req.params.id;
    const { stok, harga } = req.body;

    // Validasi
    if (stok !== undefined && stok < 0) {
      return res.status(400).json({ message: 'Stok tidak boleh negatif' });
    }
    if (harga !== undefined && harga < 0) {
      return res.status(400).json({ message: 'Harga tidak boleh negatif' });
    }

    Barang.update(id, req.body, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ message: 'Barang tidak ditemukan' });
      }
      res.json({ message: 'Barang berhasil diupdate' });
    });
  },

  deleteBarang: (req, res) => {
    const id = req.params.id;
    Barang.delete(id, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ message: 'Barang tidak ditemukan' });
      }
      res.json({ message: 'Barang berhasil dihapus' });
    });
  }
};

module.exports = barangController;