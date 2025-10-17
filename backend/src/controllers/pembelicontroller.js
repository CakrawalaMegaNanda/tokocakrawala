const Pembeli = require('../models/pembeli');

const pembeliController = {
  getAllPembeli: (req, res) => {
    Pembeli.getAll((err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  },

  searchPembeli: (req, res) => {
    const nama = req.query.nama;
    if (!nama) {
      return res.status(400).json({ message: 'Parameter nama diperlukan' });
    }
    
    Pembeli.searchByName(nama, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  },

  getPembeliById: (req, res) => {
    const id = req.params.id;
    Pembeli.getById(id, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.length === 0) {
        return res.status(404).json({ message: 'Pembeli tidak ditemukan' });
      }
      res.json(results[0]);
    });
  },

  createPembeli: (req, res) => {
    const { nama_pembeli, alamat } = req.body;

    if (!nama_pembeli || !alamat) {
      return res.status(400).json({ message: 'Semua field harus diisi' });
    }

    Pembeli.create(req.body, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({ 
        message: 'Pembeli berhasil ditambahkan',
        id: results.insertId 
      });
    });
  },

  updatePembeli: (req, res) => {
    const id = req.params.id;
    Pembeli.update(id, req.body, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ message: 'Pembeli tidak ditemukan' });
      }
      res.json({ message: 'Pembeli berhasil diupdate' });
    });
  },

  deletePembeli: (req, res) => {
    const id = req.params.id;
    Pembeli.delete(id, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ message: 'Pembeli tidak ditemukan' });
      }
      res.json({ message: 'Pembeli berhasil dihapus' });
    });
  }
};

module.exports = pembeliController;