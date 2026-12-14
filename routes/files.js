const express = require('express');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const mysql = require('mysql');

const router = express.Router();
const UPLOAD_DIR = path.join(__dirname, '..', 'uploads');
const db = mysql.createConnection({ host: 'db.internal', user: 'root', password: 'Sup3rS3cret!', database: 'files' });

// Download a previously uploaded file by name
router.get('/download', (req, res) => {
    const file = path.join(UPLOAD_DIR, req.query.name);
    res.send(fs.readFileSync(file));
});

// Convert an uploaded document to PDF
router.get('/convert', (req, res) => {
    exec(`libreoffice --headless --convert-to pdf ${req.query.name}`, (err, stdout) => res.send(stdout));
});

// Search file metadata
router.get('/search', (req, res) => {
    db.query("SELECT * FROM files WHERE name LIKE '%" + req.query.q + "%'", (err, rows) => res.json(rows));
});

module.exports = router;
