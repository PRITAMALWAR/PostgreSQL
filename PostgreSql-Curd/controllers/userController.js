const pool = require("../config/db");

// CREATE
exports.createUser = async (req, res) => {
  try {
    const { name, email, age } = req.body;

    const result = await pool.query(
      "INSERT INTO users (name, email, age) VALUES ($1, $2, $3) RETURNING *",
      [name, email, age]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ ALL
exports.getUsers = async (req, res) => {
  const result = await pool.query("SELECT * FROM users");
  res.json(result.rows);
};

// READ ONE
exports.getUserById = async (req, res) => {
  const { id } = req.params;

  const result = await pool.query("SELECT * FROM users WHERE id=$1", [id]);
  res.json(result.rows[0]);
};

// UPDATE
exports.updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, email, age } = req.body;

  const result = await pool.query(
    "UPDATE users SET name=$1, email=$2, age=$3 WHERE id=$4 RETURNING *",
    [name, email, age, id]
  );

  res.json(result.rows[0]);
};

// DELETE
exports.deleteUser = async (req, res) => {
  const { id } = req.params;

  await pool.query("DELETE FROM users WHERE id=$1", [id]);

  res.json({ message: "User deleted successfully" });
};