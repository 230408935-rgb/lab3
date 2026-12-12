export function calculateClassAverage(students, courseId) {
  const grades = students
    .flatMap(student => student.courses)
    .filter(course => course.courseId === courseId)
    .map(course => course.grade);

  if (grades.length === 0) return 0;
  return grades.reduce((sum, grade) => sum + grade, 0) / grades.length;
}

export function findTopStudent(students) {
  return students.reduce(
    (top, student) => (top === null || student.getAverage() > top.getAverage() ? student : top),
    null
  );
}

export function filterStudents(students, criteriaFn) {
  return students.filter(student => criteriaFn(student));
}