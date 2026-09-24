// This connects Node.js to SQLite
// It also runs model.sql to create tables

const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');

const db = new sqlite3.Database('./data/app.db');

const initDB = () => {
  const sql = fs.readFileSync('./model.sql').toString();

  db.exec(sql, (err) => {
    if (err) console.error("DB Error:", err);
    else console.log("Database initialized");
  });
};

module.exports = { db, initDB };