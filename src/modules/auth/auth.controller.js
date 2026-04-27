const pool = require("../../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
    try {
  const { username, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const result = await pool.query(
    "INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id, username, email",
    [username, email, hashedPassword]
  );

  res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};
 const login = async (req, res) => {
    try {
  const { email, password } = req.body;
  const result = await pool.query("SELECT * FROM users WHERE email = $1", 
    [email]
);

if (result.rows.length === 0) {
    return res.status(400).json({ error: "User not Found" });
    const user = result.rows[0];

const isValid = await bcrypt.compare(password, user.password_hash);

if(!isValid) 
    return res.status(400).json({ error: "Invalid password" });

    const token = jwt.sign({ id: user.id, role: user.role},
        process.env.bcrypt_secret, { expiresIn: "1d" }

    );
    res.json({ token });
 } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
 }
};


module.exports = {
    register,
    login,
};