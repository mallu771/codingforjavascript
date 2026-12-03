class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }

  display() {
    console.log(`${this.name}: ${this.salary}`);
  }
}

const emp1 = new Employee("John", 30000);

emp1.display();

//JavaScript classes use the prototype system internally.