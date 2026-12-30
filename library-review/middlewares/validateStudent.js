function validateStudent(req, res, next) {
  const name = req.body?.name;
  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "Tên học viên là bắt buộc" });
  }
  req.body.name = name.trim();
  next();
}

export default validateStudent;
