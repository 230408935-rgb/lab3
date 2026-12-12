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