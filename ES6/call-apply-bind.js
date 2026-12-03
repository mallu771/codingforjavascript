//call()
//Calls a function immediately with a specified this value and individual arguments.

const employee = {
    name:"mallu"
}
function Display(city){
    console.log(`${this.name} and city is ${city}`)
}
//Display.call(employee,"bengalore");

//apply()
//Similar to call(), but arguments are passed as an array (or array-like object).

//Display.call(employee,["bengalore"]);

//bind()
//Returns a new function with a bound this value. It does not execute the function immediately.
const newDisplay = Display.bind(employee,"bengalore");
n/* ewDisplay()

Method	Executes immediately?	Arguments
call()	Yes	Individual arguments
apply()	Yes	Array / array-like
bind()	No	Individual arguments


Real-world example: You have a function that formats employee information. 
You want to reuse it for different employee objects without rewriting it. */