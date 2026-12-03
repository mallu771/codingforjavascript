//Reference concept
//Objects and arrays are reference types.

const employee= {
    name:"mallu",
}

const emp2 = employee;
emp2.name = "manju";
console.log(employee.name);
