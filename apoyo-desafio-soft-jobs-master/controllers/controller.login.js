import { pool } from "../server.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const SECRET = "contraseña";

export const loginUsuario = async (req, res) => {
  try {
    const { email, password } = req.body;

    const consulta = "SELECT * FROM usuarios WHERE email = $1";
    const { rows } = await pool.query(consulta, [email]);

    if (rows.length === 0) {
      return res.status(404).json({ error: "usuario no encontrado" });
    }

    const usuario = rows[0];

    const esValida = bcrypt.compareSync(password, usuario.password);

    if (!esValida) {
      return res.status(401).json({ error: "contraseña incorrecta" });
    }

    const token = jwt.sign({ email: usuario.email }, SECRET, { expiresIn: "1h" });

    res.json({ mensaje: "login exitoso", token });

  } catch (error) {
    console.log("error:", error);
    res.status(500).json({ error: "error" });
  }
};

