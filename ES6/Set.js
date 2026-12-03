//Stores unique values.
const numbers = [1,2,2,3,3,4,5,5,6];

const unique = [...new Set(numbers)] // spread operator

console.log(unique)