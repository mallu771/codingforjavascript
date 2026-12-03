//Implement your own filter()
function filterMap(arr, callback){
let result = [];
for (let index = 0; index < arr.length; index++) {
   result.push(callback(arr[index],index,arr));
    
}
return result
}
console.log(filterMap([2,3,4,5], n=>n%2==0))