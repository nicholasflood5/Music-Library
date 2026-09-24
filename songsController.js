const { db } = require('../db');

exports.getAll = (req, res) => {
  db.all("SELECT * FROM songs", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
};

exports.create = (req, res) => {
  const { name, release_year, album_id } = req.body;

  db.run(
    "INSERT INTO songs (name, release_year, album_id) VALUES (?, ?, ?)",
    [name, release_year, album_id],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ id: this.lastID });
    }
  );
};

exports.delete = (req, res) => {
  db.run("DELETE FROM songs WHERE id=?", [req.params.id], function (err) {
    if (err) return res.status(500).json(err);
    res.json({ deleted: this.changes });
  });
};