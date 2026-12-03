const employees = [
  { name: "Rahul", salary: 25000 },
  { name: "Amit", salary: 40000 },
  { name: "John", salary: 35000 }
];

function highestSalary(arr){

   return arr.reduce((result,emp)=>{
   return emp.salary > result.salary ? emp : result;
    })

}
//console.log(highestSalary(employees))

//Sort employees by salary
const sorted = [...employees].sort((a,b)=>b.salary - a.salary);
//console.log(sorted)

const totalSalary = [...employees].reduce((total, salary)=>
    total + salary.salary,0
)
console.log(totalSalary)

//Remove a property from an object without mutating it
const user = {
  id: 1,
  name: "Rahul",
  password: "secret123",
  email: "rahul@example.com"
};

const {password, ...safeuser} = user;
console.log(safeuser)