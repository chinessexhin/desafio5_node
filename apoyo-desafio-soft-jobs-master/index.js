import express from "express";
import cors from "cors";
import { logger } from "./middleware/middleware.js";
import { errorHandler } from "./middleware/middleware.error.js";
import usuariosRouter from "./routes/routes.usurios.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);

app.use("/usuarios", usuariosRouter);

app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => console.log(`servidor en http://localhost:${PORT}`));
