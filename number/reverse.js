//Reverse a number

function reverseNumber(num) {
    let sign = Math.sign(num);
    let reversed = parseInt(Math.abs(num).toString().split('').reverse().join(''));
     
    return sign * reversed;
}

console.log(reverseNumber(12345))