// api/index.js
const express = require('express');
const app = express();

// Import router dari aplikasi utama Anda
// (sesuaikan dengan struktur Wajik API)
const mainApp = require('../src/index'); // atau file utama Anda

// Gunakan middleware dan routes dari aplikasi utama
app.use('/', mainApp);

// Export untuk Vercel serverless
module.exports = app;