const students = [
  { id: "1", name: "An" },
  { id: "2", name: "Bình" },
  { id: "3", name: "Hạnh" },
];

function searchStudents(keyword) {
  return students.filter((student) =>
    student.name.toLowerCase().includes(keyword),
  );
}

function updateStudent(id, name) {
  const student = students.find((item) => item.id === id);
  if (!student) return null;

  student.name = name;
  return student;
}

function removeStudent(id) {
  const index = students.findIndex((item) => item.id === id);
  if (index === -1) return false;

  students.splice(index, 1);
  return true;
}

export { searchStudents, updateStudent, removeStudent };

