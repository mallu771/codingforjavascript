//this refers to the execution context of a function. 
// Its value depends on how a function is called, not simply where it is written.
//Example: Object method

const employee = {
    name:"mallu",
    role:"SDE",

    display(){
      console.log(this.name);
      console.log(this.role)
    }
}

employee.display()

//normal function

function Display(){
    console.log(this)
}

Display();
//In strict mode, this is undefined. In a non-strict browser script, it is generally the global object (window).

//Example: Arrow function
const employees = {
  name: "John",

  display: () => {
    console.log(this.name);
  }
};

employees.display();
//Arrow functions don't create their own this. They inherit it lexically from the surrounding scope.
//  Therefore, this is not the right way to define an object method that needs the object's this.