const db = require("../config/db");

const Product = {
  async findAll() {
    const [rows] = await db.query(`
      SELECT
        p.*,
        c.name AS category_name,
        s.name AS supplier_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN suppliers s ON p.supplier_id = s.id
      ORDER BY p.id DESC
    `);
    return rows;
  },

  async findById(id) {
    const [rows] = await db.query("SELECT * FROM products WHERE id = ?", [id]);
    return rows[0] || null;
  },

  async create({ name, sku, category_id, supplier_id, stock_quantity, price }) {
    const qty = Number(stock_quantity) || 0;
    const unitPrice = Number(price) || 0;
    const [result] = await db.query(
      `INSERT INTO products (name, sku, category_id, supplier_id, stock_quantity, price)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, sku || null, category_id || null, supplier_id || null, qty, unitPrice]
    );
    return {
      id: result.insertId,
      name,
      sku: sku || null,
      category_id: category_id || null,
      supplier_id: supplier_id || null,
      stock_quantity: qty,
      price: unitPrice,
    };
  },

  async update(id, { name, sku, category_id, supplier_id, stock_quantity, price }) {
    const qty = Number(stock_quantity) || 0;
    const unitPrice = Number(price) || 0;
    await db.query(
      `UPDATE products
       SET name = ?, sku = ?, category_id = ?, supplier_id = ?, stock_quantity = ?, price = ?
       WHERE id = ?`,
      [name, sku || null, category_id || null, supplier_id || null, qty, unitPrice, id]
    );
  },

  async remove(id) {
    await db.query("DELETE FROM products WHERE id = ?", [id]);
  },
};

module.exports = Product;