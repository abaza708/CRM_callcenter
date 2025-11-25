const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'app.db');
const db = new sqlite3.Database(dbPath);

db.on('error', (err) => {
  console.error('SQLite error', err);
});

const init = () => {
  db.serialize(() => {
    db.exec('PRAGMA foreign_keys = ON;');

    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        name VARCHAR(255) NOT NULL,
        role VARCHAR(50) NOT NULL,
        hire_date DATE,
        salary_rate INTEGER,
        status VARCHAR(20) DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS leads (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        lead_name VARCHAR(255) NOT NULL,
        phone_number VARCHAR(50) NOT NULL,
        manager VARCHAR(255),
        chat_id VARCHAR(255),
        geo VARCHAR(255),
        stage VARCHAR(50) DEFAULT 'new',
        individual_request TEXT,
        call_source VARCHAR(50),
        payment_amount INTEGER,
        payment_status VARCHAR(20) DEFAULT 'pending',
        created_by INTEGER,
        assigned_to INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (created_by) REFERENCES users(id),
        FOREIGN KEY (assigned_to) REFERENCES users(id)
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS call_attempts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        lead_id INTEGER,
        operator_id INTEGER,
        attempt_number INTEGER NOT NULL,
        call_result VARCHAR(50) NOT NULL,
        notes TEXT,
        duration INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (lead_id) REFERENCES leads(id),
        FOREIGN KEY (operator_id) REFERENCES users(id)
      )
    `);
  });
};

init();

module.exports = db;
