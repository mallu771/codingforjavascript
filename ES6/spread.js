//expand elements of an array or properties of an object into individual elements
const oldEmployee = {
  id: 101,
  name: "John",
  salary: 30000
};

const updateEmployee = {
    ...oldEmployee,
    salary : 50000
}
console.log(updateEmployee)

const oldArray = [1, 2, 3];
const newArray = [...oldArray, 4, 5, 6];
console.log(newArray)
//Real-world use: Updating React state immutably.
// used in function call, array literal