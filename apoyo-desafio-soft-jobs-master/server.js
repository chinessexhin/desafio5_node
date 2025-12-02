import pkg from "pg";
const { Pool } = pkg;

export const pool = new Pool({
  host: "localhost",
  user: "postgres",
  password: "contraseña",
  database: "softjobs",
  port: 5432,
});
