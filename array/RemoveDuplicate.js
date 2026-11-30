
// Remove duplicate elements from an array

function RemoveDuplicate(arr){
  
    return [...new Set(arr)]

}
//console.log(RemoveDuplicate([10,30,20,30,40,60]));

// without set

function removeDuplicateNumber(arr){
     let result = [];
    for (const num of arr) {
        if(!result.includes(num)){
            result.push(num)
        }
    }
   return result;
}
console.log(removeDuplicateNumber([20,30,10,30,40,10]))