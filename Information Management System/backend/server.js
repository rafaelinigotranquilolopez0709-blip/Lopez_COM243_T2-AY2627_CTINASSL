const express = require("express");
const cors = require("cors");
const path = require("node:path");
require("dotenv").config();

const db = require("./config/db");
const inventoryRoutes = require("./routes/inventoryRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// View Engine & Static Assets
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../frontend/views"));
app.use(express.static(path.join(__dirname, "../frontend/public")));

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/", (req, res) => {
  res.redirect("/dashboard");
});
app.use("/", inventoryRoutes);

// Verify MySQL connection and start server
(async () => {
  try {
    const conn = await db.getConnection();
    conn.release();
    console.log("MySQL Connected Successfully!");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("MySQL connection error:", error.message);
    process.exit(1);
  }
})();