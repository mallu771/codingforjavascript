//Find the intersection of two arrays

function intersection(arr1,arr2){
    return arr1.filter((f)=> arr2.includes(f))


}

//console.log(intersection([1,3,4,6],[3,4,5,7]))

//Optimized version:

function intersectionOpt(arr1,arr2){

    let set = new Set(arr2);

    return [...new Set(arr1.filter((num)=> set.has(num)))]

}

console.log(intersectionOpt([3,5,7,8],[2,3,4,7]))