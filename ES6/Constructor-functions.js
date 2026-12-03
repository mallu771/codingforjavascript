//Before ES6 classes, constructor functions were commonly used to create objects with shared methods.

function Employee(name, salary) {
  this.name = name;
  this.salary = salary;
}

Employee.prototype.display = function () {
  console.log(this.name, this.salary);
};

const emp1 = new Employee("John", 30000);
const emp2 = new Employee("David", 40000);

emp1.display();
emp2.display();