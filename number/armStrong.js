//Check Armstrong number

function armstrong(num){
   let digits = String(num).split('');
   let power = digits.length;
   let sum = digits.reduce((total, digit)=> total + Math.pow(Number(digit), power), 0);
   return sum === num;

}
console.log(armstrong(153));

function checkArmstrongInRange(start, end) {
    let armstrongNumbers = [];
    for (let i = start; i <= end; i++) {
        if (armstrong(i)) {
            armstrongNumbers.push(i);
        }   
}
    return armstrongNumbers;
}   

console.log(checkArmstrongInRange(100, 999)); // [153, 370, 371, 407]


