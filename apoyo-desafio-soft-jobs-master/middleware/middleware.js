import jwt from "jsonwebtoken";

const SECRET = "contraseña";

export const verificarToken = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ error: "token no enviado" });
    }

    const payload = jwt.verify(token, SECRET);
    req.email = payload.email;

    next();
  } catch (error) {
    console.log("error:", error);
    res.status(401).json({ error: "token invalido" });
  }
};
