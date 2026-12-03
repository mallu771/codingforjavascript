const employees = [
  { id: 1, name: "Rahul", salary: 30000, active: true },
  { id: 2, name: "Amit", salary: 50000, active: false },
  { id: 3, name: "Manju", salary: 40000, active: true },
  { id: 4, name: "Mallikarjun", salary: 60000, active: true }
];

function topthreeEmployee(employee){
   return employee.sort((a,b)=> b.salary - a.salary).splice(0,3)
}
 console.log(topthreeEmployee(employees))