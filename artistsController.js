// =========================================
// Handles logic for Artists API
// =========================================

const { db } = require('../db');

exports.getAll = (req, res) => {
  db.all("SELECT * FROM artists", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
};

exports.create = (req, res) => {
  const { name, genre, monthly_listeners } = req.body;

  db.run(
    "INSERT INTO artists (name, genre, monthly_listeners) VALUES (?, ?, ?)",
    [name, genre, monthly_listeners],
    function (err) {
      if (err) return res.status(500).json(err);
      res.status(201).json({ id: this.lastID });
    }
  );
};

exports.delete = (req, res) => {
  db.run("DELETE FROM artists WHERE id=?", [req.params.id], function (err) {
    if (err) return res.status(500).json(err);
    res.json({ deleted: this.changes });
  });
};