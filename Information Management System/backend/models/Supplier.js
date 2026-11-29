const db = require("../config/db");

const Supplier = {
  async findAll() {
    const [rows] = await db.query("SELECT * FROM suppliers ORDER BY id DESC");
    return rows;
  },

  async findById(id) {
    const [rows] = await db.query("SELECT * FROM suppliers WHERE id = ?", [id]);
    return rows[0] || null;
  },

  async create({ name, email, phone, address }) {
    const [result] = await db.query(
      "INSERT INTO suppliers (name, email, phone, address) VALUES (?, ?, ?, ?)",
      [name, email || null, phone || null, address || null]
    );
    return {
      id: result.insertId,
      name,
      email: email || null,
      phone: phone || null,
      address: address || null,
    };
  },

  async update(id, { name, email, phone, address }) {
    await db.query(
      "UPDATE suppliers SET name = ?, email = ?, phone = ?, address = ? WHERE id = ?",
      [name, email || null, phone || null, address || null, id]
    );
  },

  async remove(id) {
    await db.query("DELETE FROM suppliers WHERE id = ?", [id]);
  },
};

module.exports = Supplier;