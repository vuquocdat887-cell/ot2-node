import * as courses from "../courseService.js";

function detail(req, res) {
  const course = courses.findCourseById(req.params.id);
  if (!course) {
    return res.status(404).json({ error: "Không tìm thấy khóa học" });
  }
  res.json(course);
}

function create(req, res) {
  const title = req.body?.title;
  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "Title là bắt buộc" });
  }
  res.status(201).json(courses.createCourse(title.trim()));
}

export { detail, create };
