import express from "express";
import { registrarUsuario, obtenerUsuario } from "../controllers/controller.usuarios";

const router = express.Router();

router.post("/usuarios", registrarUsuario);
router.get("/usuarios", obtenerUsuario);

export default router;
