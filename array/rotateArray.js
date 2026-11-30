//Rotate array by K positions

function Rotate(arr, k){
    let n = arr.length;
    if(n === 0) return [];
    k = k % n

    return [...arr.splice(-k), ...arr.splice(0,n-k)]
    

}

console.log(Rotate([1,2,3,4,5,6],3))