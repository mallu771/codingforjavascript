

const employees = [
  { id: 1, name: "John", salary: 30000 },
  { id: 2, name: "David", salary: 40000 },
  { id: 3, name: "Smith", salary: 50000 }
];

const employee = employees.find(emp => emp.id === 2);

console.log(employee);
// { id: 2, name: "David", salary: 40000 }

const index = employees.findIndex(emp => emp.id === 2);

console.log(index); // 1

//Real-world usage: Finding a particular employee before editing or deleting their record.