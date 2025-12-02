export const errorHandler = (err, res) => {
  console.error("error en el servidor:", err.message);

  res.status(err.status || 500).json({
    ok: false,
    error: err.message || "error interno"
  });
};
