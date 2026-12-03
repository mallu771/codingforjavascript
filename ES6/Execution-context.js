//Execution context
//An execution context is the environment in which JavaScript code is evaluated.

//Important types:
//1. Global execution context.
//2. Function execution context.
//3. Eval execution context (rarely used).

//When JavaScript runs a function, it creates a new function execution context.
//The inner function can access its own scope, its outer function's scope, and the global scope.
var company = "ABC"
function Employee(){
   var name ="mallu";
    function evaluvate(){
   console.log(name);
   console.log(company);

    }
  evaluvate();
}
Employee();