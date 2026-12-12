import { Student } from './models.js';
import { fetchStudents } from './database.js';
import { calculateClassAverage, findTopStudent, filterStudents } from './analytics.js';

console.log('Fetching data from database...');

fetchStudents(rawData => {
  console.log('Data received!\n');

  const students = rawData.map(({ id, name, courses }) => new Student(id, name, courses));

  console.log('Testing Immutability:');
  console.log(`Original ID: ${students[0].id}`);
  console.log('Attempting to change ID to 999...');
  try {
    students[0].id = 999;
  } catch (error) {
    
    if (!(error instanceof TypeError)) throw error;
  }


  const result = students[0].id === 1 ? 'Success: ID did not change' : 'Failed: ID changed';
  console.log(`Final ID: ${students[0].id} (${result})\n`);

  console.log('--- Analytics Report ---');
  console.log(`Class Average for Course 101: ${calculateClassAverage(students, 101).toFixed(2)}`);

  const top = findTopStudent(students);
  console.log(`Top Student: ${top.name} (Average: ${top.getAverage()})`);

  const inCourse102 = filterStudents(students, s => s.courses.some(c => c.courseId === 102));
  console.log(`Students in Course 102: ${inCourse102.map(s => s.name).join(', ')}`);
});