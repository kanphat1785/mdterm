import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "db",
  user: "root",
  password: "root",
  database: "coffee_shop",
});

app.get("/menu", (req, res) => {
  db.query("SELECT * FROM menu", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.post("/order", (req, res) => {
  const { item_id, quantity } = req.body;
  db.query(
    "INSERT INTO orders (item_id, quantity) VALUES (?, ?)",
    [item_id, quantity],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Order saved!" });
    }
  );
});

app.listen(4000, () => console.log("✅ Backend running on port 4000"));
