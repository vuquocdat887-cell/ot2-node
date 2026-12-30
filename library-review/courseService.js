import { v4 as uuidv4 } from "uuid";

const courses = [{ id: "1", title: "JavaScript căn bản" }];
function findCourseById(id) {
  return courses.find((course) => course.id === id);
}

function createCourse(title) {
  const course = { id: uuidv4(), title };
  courses.push(course);
  return course;
}

export { findCourseById, createCourse };
