//Reduces an array to a single accumulated result.

//Real-world example: Calculate total employee salary.

const totalSalary = employees.reduce(
  (total, employee) => total + employee.salary,
  0
);

console.log(totalSalary); // 120000