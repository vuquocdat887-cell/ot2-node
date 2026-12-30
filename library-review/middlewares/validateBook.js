function validateBook(req, res, next) {
  const body = req.body;
  if (!body || typeof body.title !== "string" || !body.title.trim()) {
    return res.status(400).json({ error: "Title là bắt buộc" });
  }
  req.body.title = body.title.trim();
  next();
}

export default validateBook;
