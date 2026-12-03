//Filter active employees and sort by salary

const employees = [
  { id: 1, name: "Rahul", salary: 550000, active: true },
  { id: 2, name: "Amit", salary: 50000, active: false },
  { id: 3, name: "Priya", salary: 40000, active: true },
  { id: 4, name: "John", salary: 60000, active: true }
];


const empl = employees.filter((emp)=> emp.active === true).sort((a,b)=>b.salary- a.salary);

console.log(empl)