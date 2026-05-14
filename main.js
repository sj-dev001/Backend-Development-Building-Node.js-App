const { generateReport } = require('./reportGenerator');

const report = generateReport('Alice', [12, 15, 8, 10, 14]);
console.log('Student Report:');
console.log(`Name: ${report.name}`);
console.log(`Scores: ${report.scores.join(', ')}`);
console.log(`Average: ${report.average}`);
console.log(`Status: ${report.status}`);
