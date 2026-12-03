//A higher-order function either accepts a function as an argument or returns a function.
//Real-world usage: Reusable business calculations, callbacks and React event handlers.

function Higher(a, b, operation){
    return operation(a,b)
}
 const addition = (a,b) => a+ b;

console.log(Higher(20,30,addition))

