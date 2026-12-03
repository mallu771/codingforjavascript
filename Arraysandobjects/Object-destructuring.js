//Object destructuring : extracts the property name indide the {}. and here order is not follow.
const employee = {
  id: 101,
  name: "John",
  department: "IT"
};

const { id, name, department } = employee;

console.log(name); // John

//Real-world usage: Extract API response properties or React props