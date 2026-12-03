//Convert an array into an object
// output: {
 // 1: { id: 1, name: "Rahul" },
 // 2: { id: 2, name: "Amit" },
  //3: { id: 3, name: "John" }
//}
/* const users = [
  { id: 1, name: "Rahul" },
  { id: 2, name: "Amit" },
  { id: 3, name: "John" }
];

const arr = Object.fromEntries(users.map((m)=> [m.id, m.name]));
 */
//console.log(arr)

//Group employees by department

const employees = [
  { name: "Rahul", department: "IT" },
  { name: "Amit", department: "HR" },
  { name: "John", department: "IT" },
  { name: "Priya", department: "HR" }
];

function GroupofEMployee(employee){
return employee.reduce((result, emp)=>{
    const department = emp.department;
    if(!result[department]){
        result[department] = [];
    }
    else{
        result[department].push(emp)
    }
    return result;
 },{})
  

}
console.log(GroupofEMployee(employees))

