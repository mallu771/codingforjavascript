//Creates a new array by transforming each element.

//Real-world example: Display employee names.

const employees = [
  { id: 1, name: "John", salary: 30000 },
  { id: 2, name: "David", salary: 40000 },
  { id: 3, name: "Smith", salary: 50000 }
];

const names = employees.map(employee => employee.name);

console.log(names);
// ["John", "David", "Smith"]