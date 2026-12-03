//Returns elements that satisfy a condition.

//Real-world example: Find employees earning more than ₹35,000.
const employees = [
  { id: 1, name: "John", salary: 30000 },
  { id: 2, name: "David", salary: 40000 },
  { id: 3, name: "Smith", salary: 50000 }
];
const highSalaryEmployees = employees.filter(
  employee => employee.salary > 35000
);

console.log(highSalaryEmployees);