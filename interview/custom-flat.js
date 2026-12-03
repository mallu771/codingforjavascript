//Implement custom flat()

function customFlat(arr, depth = Infinity){
    let result = [];
 for (const item of arr) {
    if(Array.isArray(item) && depth > 0){
         result.push(...customFlat(item, depth - 1))
    }
    else{
      result.push(item)
    }
 }
 return result
}
const arr1 = [1, [2, 3], [4, [5, 6]]];
console.log(customFlat(arr1))