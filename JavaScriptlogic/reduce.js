//Implement your own reduce()

function reduceMap(array, callback, initialValue){
 let result = initialValue;
    for (let index = 0; index < array.length; index++) {
       result = callback(result, array[index])
        
    }
return result
}

console.log(reduceMap([1,2,3,4,5],(total, num)=> total + num,0))