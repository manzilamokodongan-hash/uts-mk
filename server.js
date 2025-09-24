const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Koneksi ke database
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "todolist_db"
});

// Test koneksi
db.connect(err => {
  if(err) console.log(err);
  else console.log("Database connected!");
});

// GET semua todo
app.get("/todos", (req, res) => {
  db.query("SELECT * FROM todos", (err, result) => {
    if(err) res.send(err);
    else res.json(result);
  });
});

// POST tambah todo
app.post("/todos", (req, res) => {
  const todo = req.body.todo;
  db.query("INSERT INTO todos(todo) VALUES(?)", [todo], (err, result) => {
    if(err) res.send(err);
    else res.json({ message: "Todo added!" });
  });
});

// Jalankan server
app.listen(5000, () => {
  console.log("Server jalan di http://localhost:5000");
});
