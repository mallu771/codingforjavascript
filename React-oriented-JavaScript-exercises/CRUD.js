
//Employee CRUD operations

let employees = [
  { id: 1, name: "John", salary: 30000 },
  { id: 2, name: "David", salary: 40000 }
];

//ADD
employees = [...employees, { id: 3, name: "Mallu", salary: 70000 }]
//Update
employees = employees.map(employee=> employee.id === 1 ? {...employee, salary: 100000}: employee )

//delete
employees = employees.filter(emp=> emp.id !== 2)

console.log(employees)