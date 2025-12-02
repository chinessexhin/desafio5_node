import express from "express";
import { loginUsuario } from "../controllers/controller.login";

const router = express.Router();

router.post("/login", loginUsuario);

export default router;
