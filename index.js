// ===== index.js =====
require('dotenv').config();
const express = require("express");
const app = express();
const cors = require("cors");

// const detailRoutes = require('./routes/detailRoutes')
const dataSiswaRoutes = require("./routes/dataSiswaRoutes");

app.use(cors());
app.use(express.json());


app.use("/api/data_siswa", dataSiswaRoutes);
// app.use('/api/detail', detailRoutes)

// Jalankan server
const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});
