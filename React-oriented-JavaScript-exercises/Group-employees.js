const employees = [
  { name: "John", department: "IT" },
  { name: "David", department: "HR" },
  { name: "Smith", department: "IT" }
];



 const GroupEmp = employees.reduce((result,emp)=> {
        let department = emp.department;

        if(!result[department]){
            result[department] = []
        }
        result[department].push(emp)
        return result
    },{}
    
    )

console.log(GroupEmp);
