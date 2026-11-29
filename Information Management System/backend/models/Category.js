const db = require("../config/db");

const Category = {
  async findAll() {
    const [rows] = await db.query("SELECT * FROM categories ORDER BY id DESC");
    return rows;
  },

  async findById(id) {
    const [rows] = await db.query("SELECT * FROM categories WHERE id = ?", [id]);
    return rows[0] || null;
  },

  async create({ name, description }) {
    const [result] = await db.query(
      "INSERT INTO categories (name, description) VALUES (?, ?)",
      [name, description || null]
    );
    return { id: result.insertId, name, description: description || null };
  },

  async update(id, { name, description }) {
    await db.query(
      "UPDATE categories SET name = ?, description = ? WHERE id = ?",
      [name, description || null, id]
    );
  },

  async remove(id) {
    await db.query("DELETE FROM categories WHERE id = ?", [id]);
  },
};

module.exports = Category;