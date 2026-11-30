//Find the sum of array elements

function Sum(arr){
   
    return arr.reduce((add,num)=>(add + num),0)

}
//console.log(Sum([30,20,34]));

// without reduce

function ArrSum(arr){

    let result = 0;
    for (const num of arr) {
        
        result += num;
    }
  return result
}

console.log(ArrSum([40,34,23,23,56]))