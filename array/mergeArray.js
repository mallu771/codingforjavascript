//Merge two arrays and remove duplicates

function  mergeArray(arr1,arr2){
     
    const merge = [...new Set([...arr1, ...arr2])]
     return merge.sort()
}

console.log(mergeArray([1,3,4],[2,3,5]))