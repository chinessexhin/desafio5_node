import { encriptarPassword } from "../help.js";
import { pool } from "../server.js";

export const registrarUsuario = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      const err = new Error("faltan cosas");
      err.status = 400;
      throw err;
    }

    const passwordEncriptada = await encriptarPassword(password);

    const query = `
      INSERT INTO usuarios (email, password)
      VALUES ($1, $2)
      RETURNING id, email;
    `;

    const { rows } = await pool.query(query, [email, passwordEncriptada]);

    res.status(201).json({
      ok: true,
      usuario: rows[0],
    });

  } catch (err) {
    next(err);
  }
};
