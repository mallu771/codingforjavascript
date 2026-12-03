//Implement custom filter() with proper thisArg

function customFilter(arr, callback, thisArg){

    let result = [];
  for (let index = 0; index < arr.length; index++) {
    
    if(index in arr){
        if(callback.call(thisArg,arr[index],index,arr)){
            result.push(arr[index])
        }
    }
    
  }
 return result

}

const numbers = [10, 20, 30, 40, 50];

const context = {
  minimum: 25
};

console.log(customFilter(numbers,function(num){return num > this.minimum},context))