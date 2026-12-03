//Find factorial of a number

function Factorial(num){
  let result = 1;
  for (let index = 2; index <= num; index++) {
    
    result*= index;
  }
return result
}
console.log(Factorial(6));