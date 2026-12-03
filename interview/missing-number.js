
//Find the first missing positive number

function missingNumber(arr){
    
    const number = new Set(arr);

    let num = 1;

    while(number.has(num)){
        num++;
    }
  return num
}

console.log(missingNumber([3, 4, -1,-2,1]));
console.log(missingNumber([1, 2, 3,4,5,7]));