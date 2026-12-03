//Search employees by name
 function searchEmployee(employee, searchTerm){
      return employee.filter((emp)=> emp.name.toLowerCase().includes(searchTerm.toLowerCase()))
 }

 const employees = [
  { id: 1, name: "Rahul", salary: 30000, active: true },
  { id: 2, name: "Amit", salary: 50000, active: false },
  { id: 3, name: "Manju", salary: 40000, active: true },
  { id: 4, name: "Mallikarjun", salary: 60000, active: true }
];

console.log(searchEmployee(employees,"R"))
//This is similar to implementing search functionality in a React data table.