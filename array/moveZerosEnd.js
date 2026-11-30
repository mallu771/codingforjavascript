//Move all zeros to the end

function AllZeros(arr){
    let nonZero = arr.filter((m)=>m !== 0);
    let zeros = arr.filter((n)=> n === 0);

    return [...nonZero, ...zeros]

}

console.log(AllZeros([0,2,4,5,0,5,8]))