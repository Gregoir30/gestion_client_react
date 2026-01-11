const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());

// config multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + ext);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
});

// route upload
app.post("/upload", upload.single("image"), (req, res) => {
  res.json({
    filename: req.file.filename,
  });
});

// servir les images
app.use("/uploads", express.static("uploads"));

app.listen(8000, () => {
  console.log("Upload server running on http://localhost:8000");
});
