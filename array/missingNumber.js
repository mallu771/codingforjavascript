//Find missing number from 1 to N

function MissingNumber(arr,n){

    let expectedSum = (n*(n+1)/2);
    let actualSum = arr.reduce((num,sum)=> (num + sum),0 )
    return expectedSum - actualSum
}

console.log(MissingNumber([2,3,1,6,4],6))

function MissingNumber1(arr){
    const n = arr.length+1;
    let expectedSum = (n*(n+1)/2);
    let actualSum = arr.reduce((num,sum)=> (num + sum),0 )
    return expectedSum - actualSum
}

console.log(MissingNumber1([2,3,1,5,4,7]))