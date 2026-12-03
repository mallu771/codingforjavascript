//Find common elements in 3 arrays

function findArrays(array1,array2,array3){
    const arr2 = new Set(array2);
    const arr3 = new Set(array3);
   return [...new Set(array1)].filter((num)=> arr2.has(num) && arr3.has(num))
}

const arr1 = [1, 2, 3, 4, 5];
const arr2 = [2, 3, 4, 6];
const arr3 = [2, 3, 7, 4];
console.log(findArrays(arr1,arr2,arr3))