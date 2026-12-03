//Fibonacci series

function fibonacci(num){

    let result = [];
let a = 0;
let b= 1;

for(let i = 0; i<num; i++){
  result.push(a)
    let next = a + b;
    a = b;
    b = next;
}
return result

}
console.log(fibonacci(7)); //[0,1,1,2,3,5,8]