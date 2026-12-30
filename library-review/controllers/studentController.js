import * as students from "../studentCatalog.js";

function list(req, res) {
  const q = req.query.q;
  if (q !== undefined && typeof q !== "string") {
    return res.status(400).json({ error: "q phải là chuỗi" });
  }

  const keyword = (q ?? "").trim().toLowerCase();
  res.json(students.searchStudents(keyword));
}

function update(req, res) {
  const student = students.updateStudent(req.params.id, req.body.name);
  if (!student) {
    return res.status(404).json({ error: "Không tìm thấy học viên" });
  }
  res.json(student);
}

function remove(req, res) {
  const removed = students.removeStudent(req.params.id);
  if (!removed) {
    return res.status(404).json({ error: "Không tìm thấy học viên" });
  }
  res.status(204).end();
}

export { list, update, remove };

