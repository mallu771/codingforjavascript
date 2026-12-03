//implement your own map()

function ownMap(arr, callback){
  let result = [];
    for (let i = 0; i < arr.length; i++) {
        
        result.push(callback(arr[i]))
    }
 return result;
}
let Number = [1,2,3,4]
console.log(ownMap(Number, n=>n+2))